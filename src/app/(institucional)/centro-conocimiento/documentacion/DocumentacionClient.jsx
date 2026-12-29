"use client";
import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ChevronRight, FileText, Search } from 'lucide-react';
import {
  circularesCIP,
  documentosCIP,
} from '@/data/centro-conocimiento/documentacionData';
import CentroConocimientoTabs from '@/components/centro-conocimiento/CentroConocimientoTabs';
import { trackEvent } from '@/lib/analytics';

const ESTADO_BADGE = {
  Vigente: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export default function DocumentacionClient() {
  const [busqueda, setBusqueda] = useState('');
  const [filtroAnoCirc, setFiltroAnoCirc] = useState('todos');

  const query = busqueda.toLowerCase().trim();

  const docsPublicados = useMemo(
    () =>
      documentosCIP.filter((doc) => {
        if (!doc.pdfUrl) return false;
        if (!query) return true;
        return (
          doc.codigo.toLowerCase().includes(query) ||
          doc.titulo.toLowerCase().includes(query) ||
          doc.resumen.toLowerCase().includes(query)
        );
      }),
    [query]
  );

  const docsPendientes = useMemo(
    () => documentosCIP.filter((doc) => !doc.pdfUrl),
    []
  );

  const anosCirculares = useMemo(() => {
    const setAnos = new Set(circularesCIP.map((c) => c.ano).filter(Boolean));
    return Array.from(setAnos).toSorted((a, b) => Number(b) - Number(a));
  }, []);

  const circularesAgrupadas = useMemo(() => {
    const filtradas = circularesCIP
      .filter((c) => {
        const matchAno = filtroAnoCirc === 'todos' || c.ano === filtroAnoCirc;
        const matchText =
          !query ||
          c.titulo.toLowerCase().includes(query) ||
          c.codigo.toLowerCase().includes(query) ||
          (c.registro && c.registro.toLowerCase().includes(query)) ||
          (c.categoria && c.categoria.toLowerCase().includes(query));
        return matchAno && matchText;
      })
      .toSorted(
        (a, b) =>
          b.fecha.localeCompare(a.fecha) ||
          (b.consecutivo ?? 0) - (a.consecutivo ?? 0)
      );

    const grupos = new Map();
    for (const item of filtradas) {
      if (!grupos.has(item.ano)) grupos.set(item.ano, []);
      grupos.get(item.ano).push(item);
    }

    return Array.from(grupos.entries()).toSorted(
      (a, b) => Number(b[0]) - Number(a[0])
    );
  }, [query, filtroAnoCirc]);

  const withCacheBust = (url, item) =>
    `${url}?v=${encodeURIComponent(item.revision || item.updatedAt || '1')}`;

  const handleDocOpen = (doc) => {
    trackEvent('cip_documento_descargado', {
      documento_id: doc.id,
      codigo: doc.codigo,
      pdf_url: doc.pdfUrl,
    });
  };

  const handleCircularOpen = (item, formato, archivoUrl) => {
    trackEvent('cip_comunicado_descargado', {
      comunicado_id: item.id,
      codigo: item.codigo,
      formato,
      archivo_url: archivoUrl,
    });
  };

  return (
    <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
      <header className="mb-10">
        <nav
          aria-label="Ruta de navegación"
          className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6"
        >
          <Link href="/" className="hover:text-[#0a275a] transition-colors">
            Inicio
          </Link>
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
          <Link
            href="/centro-conocimiento"
            className="hover:text-[#0a275a] transition-colors"
          >
            Centro de Conocimiento
          </Link>
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
          <span className="text-[#f37321]">Documentación interna</span>
        </nav>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          <span className="text-[#0a275a]">Documentación</span>{' '}
          <span className="text-[#f37321]">interna</span>
        </h1>
        <p className="text-slate-600 text-base md:text-lg max-w-3xl leading-relaxed">
          Manuales rectores y circulares internas del CIP.
        </p>
      </header>

      <CentroConocimientoTabs activeSection="documentacion" />

      {/* PANTALLA DIVIDIDA: ÍNDICE/FILTRO FIJO + HOJA UNIFICADA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Columna izquierda fija */}
        <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-6">
          <div>
            <label
              htmlFor="buscar-documentacion"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
            >
              Buscar
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="buscar-documentacion"
                type="search"
                placeholder="Código, título o tema..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0a275a]/15 focus:border-[#0a275a]"
              />
            </div>
          </div>

          <nav aria-label="En esta página" className="border-t border-slate-200 pt-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
              En esta página
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#documentos-rectores"
                  className="text-slate-700 hover:text-[#0a275a] font-medium transition-colors"
                >
                  Documentos rectores
                </a>
              </li>
              <li>
                <a
                  href="#circulares-internas"
                  className="text-slate-700 hover:text-[#0a275a] font-medium transition-colors"
                >
                  Circulares internas
                </a>
                {anosCirculares.length > 0 && (
                  <ul className="mt-1.5 ml-3 pl-3 border-l border-slate-200 space-y-1 text-xs">
                    {anosCirculares.map((ano) => (
                      <li key={ano}>
                        <a
                          href={`#circulares-${ano}`}
                          className="text-slate-500 hover:text-[#0a275a] transition-colors"
                        >
                          Vigencia {ano}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            </ul>
          </nav>

          {anosCirculares.length > 0 && (
            <div className="border-t border-slate-200 pt-5">
              <label
                htmlFor="filtro-ano-circulares"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2"
              >
                Año de circulares
              </label>
              <select
                id="filtro-ano-circulares"
                value={filtroAnoCirc}
                onChange={(e) => setFiltroAnoCirc(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#0a275a]/15 focus:border-[#0a275a] cursor-pointer"
              >
                <option value="todos">Todos los años</option>
                {anosCirculares.map((ano) => (
                  <option key={ano} value={ano}>
                    {ano}
                  </option>
                ))}
              </select>
            </div>
          )}
        </aside>

        {/* Columna derecha principal */}
        <div className="lg:col-span-9 space-y-14 min-w-0">
          {/* 1. DOCUMENTOS RECTORES */}
          <section id="documentos-rectores" className="scroll-mt-28">
            <h2 className="text-xl font-bold text-[#0a275a] mb-4">
              Documentos rectores
            </h2>

            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                      <th scope="col" className="py-3 px-4 whitespace-nowrap">
                        Código
                      </th>
                      <th scope="col" className="py-3 px-4 min-w-[240px]">
                        Documento
                      </th>
                      <th scope="col" className="py-3 px-4 whitespace-nowrap">
                        Vigencia
                      </th>
                      <th scope="col" className="py-3 px-4 whitespace-nowrap">
                        Emisión
                      </th>
                      <th scope="col" className="py-3 px-4 whitespace-nowrap">
                        Estado
                      </th>
                      <th scope="col" className="py-3 px-4 text-center whitespace-nowrap">
                        Archivo
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {docsPublicados.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-sm text-slate-500">
                          No hay documentos rectores que coincidan con la búsqueda.
                        </td>
                      </tr>
                    ) : (
                      docsPublicados.map((doc) => {
                        const textoPaginas =
                          doc.paginas === 1 ? '1 página' : `${doc.paginas} páginas`;
                        return (
                          <tr
                            key={doc.id}
                            className="hover:bg-slate-50/70 transition-colors"
                          >
                            <td className="py-3.5 px-4 font-mono text-xs font-semibold text-slate-800 whitespace-nowrap">
                              {doc.codigo}
                            </td>
                            <td className="py-3.5 px-4">
                              <span className="font-semibold text-slate-900 leading-snug">
                                {doc.titulo}
                              </span>
                              {doc.paginas && (
                                <span className="block text-xs text-slate-400 mt-0.5">
                                  {doc.version} · {textoPaginas}
                                </span>
                              )}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-700 whitespace-nowrap">
                              {doc.vigencia}
                            </td>
                            <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                              {doc.fechaLegible}
                            </td>
                            <td className="py-3.5 px-4 whitespace-nowrap">
                              <span
                                className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                  ESTADO_BADGE[doc.estado] ||
                                  'bg-slate-100 text-slate-600 border-slate-200'
                                }`}
                              >
                                {doc.estado}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 text-center whitespace-nowrap">
                              <a
                                href={withCacheBust(doc.pdfUrl, doc)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={() => handleDocOpen(doc)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-[#0a275a] text-[#0a275a] hover:text-white transition-colors"
                              >
                                <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                                PDF
                              </a>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {docsPendientes.length > 0 && (
              <p className="mt-3 text-xs text-slate-500">
                <strong className="font-semibold text-slate-600">
                  En cierre editorial:
                </strong>{' '}
                {docsPendientes
                  .map((d) => `${d.codigo} (${d.titulo})`)
                  .join(' · ')}
              </p>
            )}
          </section>

          {/* 2. CIRCULARES INTERNAS */}
          <section id="circulares-internas" className="scroll-mt-28">
            <h2 className="text-xl font-bold text-[#0a275a] mb-4">
              Circulares internas
            </h2>

            {circularesCIP.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 px-6 py-5 text-sm text-slate-600">
                Las circulares internas se publicarán en este apartado una vez finalice su
                estandarización documental.
              </div>
            ) : circularesAgrupadas.length === 0 ? (
              <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-slate-500">
                No se encontraron circulares para la búsqueda actual.
              </div>
            ) : (
              <div className="space-y-8">
                {circularesAgrupadas.map(([ano, items]) => (
                  <div
                    key={ano}
                    id={`circulares-${ano}`}
                    className="scroll-mt-28"
                  >
                    <div className="flex items-baseline justify-between mb-2.5">
                      <h3 className="text-sm font-bold text-slate-900">
                        Vigencia {ano}
                      </h3>
                      <span className="text-xs text-slate-500">
                        {items.length} {items.length === 1 ? 'circular' : 'circulares'}
                      </span>
                    </div>

                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse text-sm">
                          <thead>
                            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                              <th scope="col" className="py-3 px-4 whitespace-nowrap">
                                Código
                              </th>
                              <th scope="col" className="py-3 px-4 min-w-[240px]">
                                Asunto
                              </th>
                              <th scope="col" className="py-3 px-4 whitespace-nowrap">
                                Fecha
                              </th>
                              <th scope="col" className="py-3 px-4 whitespace-nowrap">
                                Estado
                              </th>
                              <th scope="col" className="py-3 px-4 text-center whitespace-nowrap">
                                Archivo
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {items.map((item) => (
                              <tr
                                key={item.id}
                                className="hover:bg-slate-50/70 transition-colors"
                              >
                                <td className="py-3.5 px-4 font-mono text-xs font-semibold text-slate-800 whitespace-nowrap">
                                  {item.registro || item.codigo}
                                </td>
                                <td className="py-3.5 px-4 font-medium text-slate-900 leading-snug">
                                  {item.titulo}
                                </td>
                                <td className="py-3.5 px-4 text-xs text-slate-600 whitespace-nowrap">
                                  {item.fechaLegible}
                                </td>
                                <td className="py-3.5 px-4 whitespace-nowrap">
                                  <span
                                    className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                      ESTADO_BADGE[item.estado] ||
                                      'bg-slate-100 text-slate-600 border-slate-200'
                                    }`}
                                  >
                                    {item.estado}
                                  </span>
                                </td>
                                <td className="py-3.5 px-4 text-center whitespace-nowrap">
                                  <div className="inline-flex items-center gap-1.5">
                                    <a
                                      href={withCacheBust(item.pdfUrl, item)}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      onClick={() =>
                                        handleCircularOpen(item, 'pdf', item.pdfUrl)
                                      }
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-[#0a275a] text-[#0a275a] hover:text-white transition-colors"
                                    >
                                      <FileText
                                        className="w-3.5 h-3.5"
                                        aria-hidden="true"
                                      />
                                      PDF
                                    </a>
                                    {item.piezaUrl && (
                                      <a
                                        href={withCacheBust(item.piezaUrl, item)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        onClick={() =>
                                          handleCircularOpen(item, 'png', item.piezaUrl)
                                        }
                                        className="inline-flex items-center px-2 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-[#0a275a] hover:bg-slate-100 transition-colors"
                                      >
                                        PNG
                                      </a>
                                    )}
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
