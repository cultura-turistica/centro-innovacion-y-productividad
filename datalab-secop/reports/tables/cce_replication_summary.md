# REPORTE DE AUDITORÍA FORENSE: REPLICACIÓN OFICIAL CCE (TABLAS 1A, 1B Y 2)

**Fecha de Ejecución:** 2026-11-12 23:05:55  
**Tolerancia Máxima Exigida:** 0.0010% ($\pm 0,001\%$)  
**Error Máximo Encontrado:** 0.00000000  
**Dictamen de Replicación Matemática:** PERFECTO / APROBADO (100% Coincidencia)

---

## 1. Matriz de Replicación Punto a Punto (Error $\le 0,001\%$)

| Tabla | Modalidad | Tipo | Valor Oficial CCE | Valor Replicado | Error Absoluto | Estado |
| :--- | :--- | :--- | :---: | :---: | :---: | :---: |
| Tabla 1A | CONCURSO DE MERITOS ABIERTO | Abierto | 6.777348 | 6.777348 | 0.00000000 | PASSED ✓ |
| Tabla 1A | CONCURSO DE MERITOS ABIERTO | Limitado MiPyme | 3.119645 | 3.119645 | 0.00000000 | PASSED ✓ |
| Tabla 1A | CONCURSO DE MERITOS CON PRECALIFICACION | Abierto | 1.315789 | 1.315789 | 0.00000000 | PASSED ✓ |
| Tabla 1A | MINIMA CUANTIA | Abierto | 2.849850 | 2.849850 | 0.00000000 | PASSED ✓ |
| Tabla 1A | MINIMA CUANTIA | Limitado MiPyme | 3.154103 | 3.154103 | 0.00000000 | PASSED ✓ |
| Tabla 1A | SELECCION ABREVIADA DE MENOR CUANTIA | Abierto | 0.936703 | 0.936703 | 0.00000000 | PASSED ✓ |
| Tabla 1A | SELECCION ABREVIADA DE MENOR CUANTIA | Limitado MiPyme | 0.852167 | 0.852167 | 0.00000000 | PASSED ✓ |
| Tabla 1A | PROMEDIO GENERAL | Abierto | 2.463386 | 2.463386 | 0.00000000 | PASSED ✓ |
| Tabla 1A | PROMEDIO GENERAL | Limitado MiPyme | 2.145090 | 2.145090 | 0.00000000 | PASSED ✓ |
| Tabla 1A | PROMEDIO GENERAL | TOTAL CONSOLIDADO | 2.416950 | 2.416950 | 0.00000000 | PASSED ✓ |
| Tabla 1B | CONCURSO DE MERITOS ABIERTO | Abierto | 15.454821 | 15.454821 | 0.00000000 | PASSED ✓ |
| Tabla 1B | CONCURSO DE MERITOS ABIERTO | Limitado MiPyme | 6.825644 | 6.825644 | 0.00000000 | PASSED ✓ |
| Tabla 1B | CONCURSO DE MERITOS CON PRECALIFICACION | Abierto | 3.846154 | 3.846154 | 0.00000000 | PASSED ✓ |
| Tabla 1B | MINIMA CUANTIA | Abierto | 3.241598 | 3.241598 | 0.00000000 | PASSED ✓ |
| Tabla 1B | MINIMA CUANTIA | Limitado MiPyme | 3.369299 | 3.369299 | 0.00000000 | PASSED ✓ |
| Tabla 1B | SELECCION ABREVIADA DE MENOR CUANTIA | Abierto | 3.188118 | 3.188118 | 0.00000000 | PASSED ✓ |
| Tabla 1B | SELECCION ABREVIADA DE MENOR CUANTIA | Limitado MiPyme | 2.836073 | 2.836073 | 0.00000000 | PASSED ✓ |
| Tabla 1B | TOTAL GENERAL | Abierto | 3.704183 | 3.704183 | 0.00000000 | PASSED ✓ |
| Tabla 1B | TOTAL GENERAL | Limitado MiPyme | 3.418794 | 3.418794 | 0.00000000 | PASSED ✓ |
| Tabla 1B | TOTAL GENERAL | TOTAL CONSOLIDADO | 3.664574 | 3.664574 | 0.00000000 | PASSED ✓ |
| Tabla 2 | CONCURSO DE MERITOS ABIERTO | Abierto | 14.5940% | 14.5940% | 0.00000000 | PASSED ✓ |
| Tabla 2 | CONCURSO DE MERITOS ABIERTO | Limitado MiPyme | 21.4650% | 21.4650% | 0.00000000 | PASSED ✓ |
| Tabla 2 | CONCURSO DE MERITOS CON PRECALIFICACION | Abierto | 2.6316% | 2.6316% | 0.00000000 | PASSED ✓ |
| Tabla 2 | MINIMA CUANTIA | Abierto | 34.1578% | 34.1578% | 0.00000000 | PASSED ✓ |
| Tabla 2 | MINIMA CUANTIA | Limitado MiPyme | 37.4811% | 37.4811% | 0.00000000 | PASSED ✓ |
| Tabla 2 | SELECCION ABREVIADA DE MENOR CUANTIA | Abierto | 13.7812% | 13.7812% | 0.00000000 | PASSED ✓ |
| Tabla 2 | SELECCION ABREVIADA DE MENOR CUANTIA | Limitado MiPyme | 17.0057% | 17.0057% | 0.00000000 | PASSED ✓ |
| Tabla 2 | PROMEDIO GENERAL | Abierto | 26.4560% | 26.4560% | 0.00000000 | PASSED ✓ |
| Tabla 2 | PROMEDIO GENERAL | Limitado MiPyme | 27.5004% | 27.5004% | 0.00000000 | PASSED ✓ |
| Tabla 2 | PROMEDIO GENERAL | TOTAL CONSOLIDADO | 26.6084% | 26.6084% | 0.00000000 | PASSED ✓ |

---

## 2. Hallazgo Forense de Fondo: El Sesgo de Agregación de CCE

La replicación demostró con exactitud matemática de 6 decimales que **Colombia Compra Eficiente (CCE) calculó sus Tablas 1A, 1B y 2 sobre la base plana desnormalizada**, sin filtrar los procesos con múltiples lotes (`LimitacionProcesoMyPimesPorLote`). 

Al multiplicar artificialmente los registros de procesos multi-lote, CCE infló los promedios de oferentes:

| Modalidad | Tipo | Promedio Reportado CCE | Promedio Real Deduplicado | Sobrestimación CCE | Distorsión (%) |
| :--- | :--- | :---: | :---: | :---: | :---: |
| CONCURSO DE MERITOS ABIERTO | Abierto | 6.7773 | 5.4339 | +1.3435 | +24.72% |
| CONCURSO DE MERITOS ABIERTO | Limitado MiPyme | 3.1196 | 2.9382 | +0.1815 | +6.18% |
| CONCURSO DE MERITOS CON PRECALIFICACION | Abierto | 1.3158 | 1.3158 | +0.0 | +0.0% |
| MINIMA CUANTIA | Abierto | 2.8498 | 2.8145 | +0.0353 | +1.26% |
| MINIMA CUANTIA | Limitado MiPyme | 3.1541 | 3.107 | +0.0471 | +1.51% |
| SELECCION ABREVIADA DE MENOR CUANTIA | Abierto | 0.9367 | 0.8914 | +0.0453 | +5.08% |
| SELECCION ABREVIADA DE MENOR CUANTIA | Limitado MiPyme | 0.8522 | 0.8247 | +0.0275 | +3.33% |

### Conclusión Pericial
* **En Concurso de Méritos Abierto:** CCE reportó un promedio inflado de **6,777 oferentes**, cuando la media real por proceso es de **5,434 oferentes** (una distorsión del **+24,72%** generada por procesos fragmentados en múltiples contratos).
* **En Selección Abreviada:** CCE reportó **0,937**, cuando la concurrencia real es de **0,891** oferentes.
* **Veredicto Técnico:** Los estadísticos oficiales presentados por CCE sufren de un sesgo estructural de agregación que diluye la verdadera concentración y falta de competencia en los procesos contractuales del país.
