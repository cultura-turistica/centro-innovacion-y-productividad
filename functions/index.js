const { onRequest } = require("firebase-functions/v2/https");
const admin = require("firebase-admin");
const ALLOWED_ORIGINS = [
  "https://cip.cultura-t.com",
  "http://localhost:3000",
  "http://localhost:3001"
];
const cors = require("cors")({
  origin: (origin, callback) => {
    if (!origin || ALLOWED_ORIGINS.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Origen no autorizado por CORS"));
  }
});
const { PDFDocument, rgb, StandardFonts } = require("pdf-lib");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

admin.initializeApp();

const SEAL_PATTERN = /^CIP-\d{4}-\d{3}-[A-HJ-NP-Z2-9]{4}$/;
const SEAL_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

function generateServerSeal(identificacion) {
  const now = new Date();
  const day = String(now.getDate()).padStart(2, "0");
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const cedulaPrefix = identificacion
    ? String(identificacion).replace(/\D/g, "").substring(0, 3)
    : "000";
  const paddedCedula = cedulaPrefix.padEnd(3, "0");

  let randomPart = "";
  for (let i = 0; i < 4; i++) {
    randomPart += SEAL_CHARS.charAt(crypto.randomInt(0, SEAL_CHARS.length));
  }
  return `CIP-${day}${month}-${paddedCedula}-${randomPart}`;
}

exports.generarCertificado = onRequest({ invoker: "public", cors: ALLOWED_ORIGINS }, (req, res) => {
  cors(req, res, async () => {
    try {
      if (req.method !== "POST") {
        return res.status(405).send("Method Not Allowed");
      }

      const data = req.body || {};
      const nombre = String(data.nombre || "").trim();
      const identificacion = String(data.identificacion || "").trim();
      const correo = String(data.correo || "").trim().toLowerCase();
      const curso = String(data.curso || "").trim();
      const aceptoPoliticaPrivacidad = data.aceptoPoliticaPrivacidad === true;

      // Validación estricta de campos obligatorios y consentimiento Ley 1581
      if (!nombre || !identificacion || !correo || !curso || !aceptoPoliticaPrivacidad) {
        return res.status(400).json({
          error: "Faltan campos obligatorios (nombre, identificacion, correo, curso, aceptoPoliticaPrivacidad)."
        });
      }

      const horas = String(data.horas || "40").trim();
      const fecha = String(data.fecha || new Date().toLocaleDateString("es-CO"));
      const fechaAceptacionPolitica = data.fechaAceptacionPolitica || new Date().toISOString();
      const versionPolitica = String(data.versionPolitica || "Ley 1581 / 2026-11");

      // Sello verificado con formato oficial o generado criptográficamente en servidor
      const sello =
        typeof data.sello === "string" && SEAL_PATTERN.test(data.sello)
          ? data.sello
          : generateServerSeal(identificacion);

      // 1. Load PDF template from disk
      const templatePath = path.join(__dirname, "assets", "diploma-template.pdf");
      const templateBytes = fs.readFileSync(templatePath);

      // 2. Load PDF
      const pdfDoc = await PDFDocument.load(templateBytes);
      const pages = pdfDoc.getPages();
      const page = pages[0];
      const { width, height } = page.getSize();

      const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
      const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

      const brandColor = rgb(0, 48 / 255, 135 / 255);

      const SVG_WIDTH = 2452.0;
      const SVG_HEIGHT = 1749.0;
      const rx = width / SVG_WIDTH;
      const ry = height / SVG_HEIGHT;

      const drawCenteredTextInSvgRect = (text, svgX, svgY, svgW, svgH, isBold, baseFontSize) => {
        if (!text) return;
        const fontType = isBold ? fontBold : font;
        const pdfX = svgX * rx;
        const pdfW = svgW * rx;
        const pdfTopY = height - (svgY * ry);
        const pdfH = svgH * ry;

        let currentSize = baseFontSize;
        let textWidth = fontType.widthOfTextAtSize(text, currentSize);
        while (textWidth > pdfW * 0.95 && currentSize > 8) {
          currentSize -= 0.5;
          textWidth = fontType.widthOfTextAtSize(text, currentSize);
        }

        const finalX = pdfX + (pdfW - textWidth) / 2;
        const centerY = pdfTopY - (pdfH / 2);
        const finalY = centerY - (currentSize / 3.5);

        page.drawText(text, { x: finalX, y: finalY, size: currentSize, font: fontType, color: brandColor });
      };

      const drawTextInSvgCoords = (text, svgX, svgY, isBold, size, align = "left") => {
        if (!text) return;
        const fontType = isBold ? fontBold : font;
        let textWidth = fontType.widthOfTextAtSize(text, size);

        let finalX = svgX * rx;
        if (align === "right") {
          finalX -= textWidth;
        }
        const finalY = height - (svgY * ry) - size;

        page.drawText(text, { x: finalX, y: finalY, size: size, font: fontType, color: brandColor });
      };

      drawCenteredTextInSvgRect(curso, 292.63, 729.167, 1244.87, 87.906, true, 26);
      drawCenteredTextInSvgRect(nombre, 292.63, 874.021, 1244.87, 87.906, true, 32);

      const idValue = identificacion !== "N/A" ? `C.C. ${identificacion}` : "C.C. 1234567890";
      drawCenteredTextInSvgRect(idValue, 638.463, 977.485, 899.037, 87.906, true, 22);

      drawTextInSvgCoords(`Horas Certificadas: ${horas} horas`, 292.63, 1591, true, 11);
      drawTextInSvgCoords(`Código de Verificación: ${sello}`, 292.63, 1635, true, 9);
      drawTextInSvgCoords(`Validar en: cip.cultura-t.com/verificar`, 292.63, 1696, false, 10);
      drawTextInSvgCoords(`Fecha de Expedición: ${fecha}`, 2200, 1521, true, 16, "right");

      // Evitar sobrescritura de certificados ya emitidos a otra persona
      const docRef = admin.firestore().collection("certificados").doc(sello);
      const existingSnap = await docRef.get();
      if (existingSnap.exists) {
        const prev = existingSnap.data();
        if (prev && prev.identificacion !== identificacion) {
          return res.status(409).json({
            error: "El código de verificación ya pertenece a otro registro."
          });
        }
      } else {
        // Persistir registro nuevo incluyendo trazabilidad legal Ley 1581
        await docRef.create({
          nombre,
          curso,
          identificacion,
          correo,
          horas,
          sello,
          fecha,
          aceptoPoliticaPrivacidad: true,
          fechaAceptacionPolitica,
          versionPolitica,
          timestamp: admin.firestore.FieldValue.serverTimestamp()
        });
      }

      const pdfBytes = await pdfDoc.save();

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", `attachment; filename="Certificado_${nombre.replace(/\s+/g, "_")}.pdf"`);
      res.setHeader("X-Certificate-Seal", sello);
      res.setHeader("Access-Control-Expose-Headers", "Content-Disposition, X-Certificate-Seal");
      res.status(200).send(Buffer.from(pdfBytes));

    } catch (error) {
      console.error("Error generating PDF:", error);
      res.status(500).send("Internal Server Error");
    }
  });
});
