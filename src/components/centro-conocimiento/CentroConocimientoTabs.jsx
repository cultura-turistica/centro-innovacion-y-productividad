"use client";
import React from 'react';
import Link from 'next/link';

const SECTIONS = [
  { id: 'inicio', label: 'Inicio', href: '/centro-conocimiento' },
  {
    id: 'proyectos',
    label: 'Proyectos',
    href: '/centro-conocimiento/proyectos',
  },
  {
    id: 'publicaciones',
    label: 'Publicaciones',
    href: '/centro-conocimiento#publicaciones',
  },
  {
    id: 'documentacion',
    label: 'Documentación interna',
    href: '/centro-conocimiento/documentacion',
  },
];

export default function CentroConocimientoTabs({
  activeSection,
  onSelectInicio,
  onSelectPublicaciones,
}) {
  return (
    <nav
      aria-label="Secciones del Centro de Pensamiento"
      className="flex flex-wrap items-center gap-4 sm:gap-8 w-full border-b border-slate-200 mb-10 pb-3.5"
    >
      {SECTIONS.map((item) => {
        const isActive = activeSection === item.id;
        const baseClasses = `text-sm font-semibold px-1 py-1.5 transition-colors relative whitespace-nowrap cursor-pointer ${
          isActive
            ? 'text-slate-900'
            : 'text-slate-400 hover:text-slate-700'
        }`;

        const indicator = isActive ? (
          <span
            aria-hidden="true"
            className="absolute -bottom-[15px] left-0 w-full h-0.5 bg-[#0a275a] rounded-t-full"
          />
        ) : null;

        if (item.id === 'inicio' && onSelectInicio) {
          return (
            <button
              key={item.id}
              type="button"
              onClick={onSelectInicio}
              aria-current={isActive ? 'page' : undefined}
              className={baseClasses}
            >
              {item.label}
              {indicator}
            </button>
          );
        }

        if (item.id === 'publicaciones' && onSelectPublicaciones) {
          return (
            <button
              key={item.id}
              type="button"
              onClick={onSelectPublicaciones}
              aria-current={isActive ? 'page' : undefined}
              className={baseClasses}
            >
              {item.label}
              {indicator}
            </button>
          );
        }

        return (
          <Link
            key={item.id}
            href={item.href}
            aria-current={isActive ? 'page' : undefined}
            className={baseClasses}
          >
            {item.label}
            {indicator}
          </Link>
        );
      })}
    </nav>
  );
}
