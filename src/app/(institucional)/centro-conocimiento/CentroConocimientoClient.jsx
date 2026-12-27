"use client";
import React, { useState, useMemo, useEffect } from 'react';
import Link from 'next/link';
import { publicacionesCIP } from '@/data/centro-conocimiento/publicacionesData';
import CentroConocimientoTabs from '@/components/centro-conocimiento/CentroConocimientoTabs';
import { trackEvent } from '@/lib/analytics';
import {
  ChevronRight,
  FileText,
  Search,
  LayoutList,
  LayoutGrid,
  ArrowUpDown,
  Calendar,
  ArrowRight,
} from 'lucide-react';

export default function CentroPensamientoPage() {
  const [seccionActiva, setSeccionActiva] = useState('inicio'); // 'inicio' | 'publicaciones'
  const [busqueda, setBusqueda] = useState('');
  const [filtroAno, setFiltroAno] = useState('todos');
  const [vista, setVista] = useState('tabla'); // 'tabla' | 'tarjetas'
  const [orden, setOrden] = useState('defecto'); // 'defecto' | 'ano-desc' | 'ano-asc' | 'titulo' | 'isbn'

  useEffect(() => {
    const sincronizarHash = () => {
      if (window.location.hash === '#publicaciones') {
        setSeccionActiva('publicaciones');
      } else {
        setSeccionActiva('inicio');
      }
    };
    sincronizarHash();
    window.addEventListener('hashchange', sincronizarHash);
    return () => window.removeEventListener('hashchange', sincronizarHash);
  }, []);

  const irAInicio = () => {
    setSeccionActiva('inicio');
    if (window.location.hash) {
      window.history.replaceState(null, '', '/centro-conocimiento');
    }
  };

  const irAPublicaciones = () => {
    setSeccionActiva('publicaciones');
    window.history.replaceState(null, '', '/centro-conocimiento#publicaciones');
  };

  const anosDisponibles = useMemo(() => {
    const setAnos = new Set(publicacionesCIP.map((p) => p.ano).filter(Boolean));
    return ['todos', ...Array.from(setAnos).toSorted((a, b) => Number(b) - Number(a))];
  }, []);

  const publicacionesFiltradas = useMemo(() => {
    const resultado = publicacionesCIP.filter((pub) => {
      const q = busqueda.toLowerCase().trim();
      const coincideTexto =
        !q ||
        pub.titulo.toLowerCase().includes(q) ||
        pub.autores.toLowerCase().includes(q) ||
        pub.compilador.toLowerCase().includes(q) ||
        pub.isbn.toLowerCase().includes(q) ||
        pub.ano.includes(q);

      const coincideAno = filtroAno === 'todos' || pub.ano === filtroAno;

      return coincideTexto && coincideAno;
    });

    if (orden === 'ano-desc') {
      return resultado.toSorted((a, b) => Number(b.ano) - Number(a.ano));
    }
    if (orden === 'ano-asc') {
      return resultado.toSorted((a, b) => Number(a.ano) - Number(b.ano));
    }
    if (orden === 'titulo') {
      return resultado.toSorted((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
    }
    if (orden === 'isbn') {
      return resultado.toSorted((a, b) => a.isbn.localeCompare(b.isbn));
    }

    return resultado;
  }, [busqueda, filtroAno, orden]);

  const alternarOrdenAno = () => {
    setOrden((prev) => (prev === 'ano-desc' ? 'ano-asc' : 'ano-desc'));
  };

  const handlePdfOpen = (pub) => {
    trackEvent('cip_pdf_descargado', {
      publicacion_id: pub.id,
      publicacion_titulo: pub.titulo,
      pdf_url: pub.pdfUrl,
    });
  };

  return (
    <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
      <header className="mb-10">
        <nav
          aria-label="Ruta de navegación"
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-slate-400 mb-6"
        >
          <Link href="/" className="hover:text-[#0a275a] transition-colors">
            Inicio
          </Link>
          <ChevronRight className="w-3 h-3" aria-hidden="true" />
          <span className="text-[#f37321]">Centro de Conocimiento</span>
        </nav>

        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
          <span className="text-[#0a275a]">Centro de</span>{' '}
          <span className="text-[#f37321]">Pensamiento</span>
        </h1>
        <p className="text-slate-600 text-base md:text-lg max-w-3xl leading-relaxed">
          Proyectos ejecutados, publicaciones con ISBN y documentación interna del CIP.
        </p>
      </header>

      <CentroConocimientoTabs
        activeSection={seccionActiva}
        onSelectInicio={irAInicio}
        onSelectPublicaciones={irAPublicaciones}
      />

      {/* VISTA 1: EXACTAMENTE 3 SECCIONES */}
      <section aria-label="Secciones del Centro de Pensamiento" hidden={seccionActiva !== 'inicio'}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/centro-conocimiento/proyectos"
            className="group bg-white border border-slate-200 rounded-2xl p-7 hover:border-[#0a275a]/40 transition-colors flex flex-col justify-between min-h-[190px]"
          >
            <div>
              <h2 className="text-xl font-bold text-[#0a275a] mb-2 group-hover:text-[#f37321] transition-colors">
                Proyectos
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Proyectos territoriales e implementaciones I+D+i ejecutadas.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a275a] group-hover:gap-2.5 transition-all">
              Consultar
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>

          <button
            type="button"
            onClick={irAPublicaciones}
            className="group text-left bg-white border border-slate-200 rounded-2xl p-7 hover:border-[#0a275a]/40 transition-colors flex flex-col justify-between min-h-[190px] cursor-pointer"
          >
            <div>
              <h2 className="text-xl font-bold text-[#0a275a] mb-2 group-hover:text-[#f37321] transition-colors">
                Publicaciones
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Libros con ISBN, capítulos y modelos en acceso abierto.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a275a] group-hover:gap-2.5 transition-all">
              Consultar
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </button>

          <Link
            href="/centro-conocimiento/documentacion"
            className="group bg-white border border-slate-200 rounded-2xl p-7 hover:border-[#0a275a]/40 transition-colors flex flex-col justify-between min-h-[190px]"
          >
            <div>
              <h2 className="text-xl font-bold text-[#0a275a] mb-2 group-hover:text-[#f37321] transition-colors">
                Documentación interna
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Manuales rectores y circulares internas del CIP.
              </p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0a275a] group-hover:gap-2.5 transition-all">
              Consultar
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </span>
          </Link>
        </div>
      </section>

      {/* VISTA 2: CATÁLOGO DE PUBLICACIONES ISBN (SSR SIEMPRE PRESENTE) */}
      <section
        id="publicaciones"
        aria-label="Catálogo de publicaciones editoriales con ISBN"
        hidden={seccionActiva !== 'publicaciones'}
      >
        <div className="mb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#0a275a]">Publicaciones</h2>
            <p className="text-sm text-slate-600 mt-1">
              {publicacionesCIP.length} obras registradas con ISBN en acceso abierto.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start md:self-end">
            <span className="text-xs font-semibold text-slate-500 hidden sm:inline">Vista:</span>
            <div className="inline-flex p-1 rounded-xl bg-slate-100 border border-slate-200">
              <button
                type="button"
                onClick={() => setVista('tabla')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  vista === 'tabla'
                    ? 'bg-white text-[#0a275a] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Vista en tabla"
              >
                <LayoutList className="w-3.5 h-3.5" aria-hidden="true" />
                Directorio
              </button>
              <button
                type="button"
                onClick={() => setVista('tarjetas')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  vista === 'tarjetas'
                    ? 'bg-white text-[#0a275a] shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                title="Vista en cuadrícula"
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                Cuadrícula
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6 flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <label htmlFor="buscar-publicaciones" className="sr-only">
              Buscar publicaciones
            </label>
            <input
              id="buscar-publicaciones"
              type="search"
              placeholder="Buscar por título, autor, año o ISBN..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0a275a]/15 focus:border-[#0a275a] transition-colors"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5 text-xs text-slate-500">
            <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-2.5 py-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#0a275a]" aria-hidden="true" />
              <label htmlFor="filtro-ano-pub" className="font-semibold text-slate-600">
                Año:
              </label>
              <select
                id="filtro-ano-pub"
                aria-label="Filtrar publicaciones por año"
                value={filtroAno}
                onChange={(e) => setFiltroAno(e.target.value)}
                className="bg-transparent text-xs text-slate-800 font-semibold focus:outline-none cursor-pointer"
              >
                <option value="todos">Todos los años</option>
                {anosDisponibles
                  .filter((a) => a !== 'todos')
                  .map((ano) => (
                    <option key={ano} value={ano}>
                      {ano}
                    </option>
                  ))}
              </select>
            </div>

            <div className="inline-flex items-center gap-1.5 bg-white border border-slate-200 rounded-xl px-2.5 py-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <label htmlFor="orden-pub" className="font-semibold text-slate-600">
                Ordenar:
              </label>
              <select
                id="orden-pub"
                aria-label="Ordenar publicaciones"
                value={orden}
                onChange={(e) => setOrden(e.target.value)}
                className="bg-transparent text-xs text-slate-800 font-medium focus:outline-none cursor-pointer"
              >
                <option value="defecto">Orden oficial</option>
                <option value="ano-desc">Año (más recientes)</option>
                <option value="ano-asc">Año (más antiguos)</option>
                <option value="titulo">Título (A-Z)</option>
                <option value="isbn">Por ISBN</option>
              </select>
            </div>

            <span className="pl-1 text-slate-500 font-medium whitespace-nowrap">
              <strong className="text-slate-800 font-semibold">
                {publicacionesFiltradas.length}
              </strong>{' '}
              de {publicacionesCIP.length}
            </span>
          </div>
        </div>

        {vista === 'tabla' && (
          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600 uppercase tracking-wider">
                    <th scope="col" className="py-3.5 px-4 w-12 text-center">
                      #
                    </th>
                    <th scope="col" className="py-3.5 px-4 min-w-[280px]">
                      Publicación
                    </th>
                    <th scope="col" className="py-3.5 px-4 min-w-[220px]">
                      Autores
                    </th>
                    <th scope="col" className="py-3.5 px-4 min-w-[190px]">
                      Compilador
                    </th>
                    <th
                      scope="col"
                      onClick={alternarOrdenAno}
                      className="py-3.5 px-3 w-20 text-center cursor-pointer hover:bg-slate-100 transition-colors select-none group"
                      title="Haz clic para ordenar por año"
                    >
                      <div className="inline-flex items-center gap-1 justify-center">
                        <span>Año</span>
                        <ArrowUpDown
                          className={`w-3 h-3 ${
                            orden.startsWith('ano')
                              ? 'text-[#0a275a]'
                              : 'text-slate-400 group-hover:text-slate-600'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </th>
                    <th scope="col" className="py-3.5 px-4 min-w-[140px]">
                      ISBN
                    </th>
                    <th scope="col" className="py-3.5 px-4 w-28 text-center">
                      Archivo
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {publicacionesFiltradas.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="py-12 text-center text-slate-500">
                        No se encontraron publicaciones con los filtros o año seleccionado.
                      </td>
                    </tr>
                  ) : (
                    publicacionesFiltradas.map((pub, idx) => (
                      <tr key={pub.id} className="hover:bg-slate-50/70 transition-colors group">
                        <td className="py-3.5 px-4 text-center font-mono text-xs text-slate-400 font-semibold">
                          {idx + 1}
                        </td>
                        <td className="py-3.5 px-4">
                          <a
                            href={pub.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => handlePdfOpen(pub)}
                            className="font-semibold text-slate-900 group-hover:text-[#0a275a] transition-colors leading-snug inline-block hover:underline"
                          >
                            {pub.titulo}
                          </a>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-600 leading-relaxed">
                          {pub.autores}
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-700 font-medium">
                          {pub.compilador}
                        </td>
                        <td className="py-3.5 px-3 text-center text-xs font-mono font-semibold text-slate-700">
                          {pub.ano}
                        </td>
                        <td className="py-3.5 px-4 text-xs font-mono text-slate-700 whitespace-nowrap">
                          {pub.isbn}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          <a
                            href={pub.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => handlePdfOpen(pub)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-[#0a275a] text-[#0a275a] hover:text-white transition-colors whitespace-nowrap"
                            title="Abrir PDF"
                          >
                            <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                            PDF
                          </a>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {vista === 'tarjetas' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {publicacionesFiltradas.length === 0 ? (
              <div className="col-span-full py-12 text-center text-slate-500 bg-white rounded-2xl border border-slate-200">
                No se encontraron publicaciones con los filtros o año seleccionado.
              </div>
            ) : (
              publicacionesFiltradas.map((pub, idx) => (
                <article
                  key={pub.id}
                  className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#0a275a]/30 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3 text-xs font-mono text-slate-500">
                      <span className="font-semibold text-slate-400">#{idx + 1}</span>
                      <span>ISBN {pub.isbn}</span>
                    </div>

                    <h3 className="text-base font-bold text-slate-900 leading-snug mb-3 hover:text-[#0a275a] transition-colors">
                      <a
                        href={pub.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handlePdfOpen(pub)}
                      >
                        {pub.titulo}
                      </a>
                    </h3>

                    <div className="space-y-1 text-xs text-slate-600 mb-4">
                      <p>
                        <strong className="text-slate-800">Autores:</strong> {pub.autores}
                      </p>
                      <p>
                        <strong className="text-slate-800">Compilador:</strong> {pub.compilador}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                    <span className="font-mono font-semibold text-slate-600">{pub.ano}</span>

                    <a
                      href={pub.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handlePdfOpen(pub)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-[#0a275a] hover:bg-[#0a275a]/90 text-white transition-colors"
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      Abrir PDF
                    </a>
                  </div>
                </article>
              ))
            )}
          </div>
        )}
      </section>
    </main>
  );
}
