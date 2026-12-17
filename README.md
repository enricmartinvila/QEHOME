# QEhome Manresa

Sitio estático multilingüe (Astro SSG) del apartamento turístico QEhome en Manresa.

## Comandos

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Servidor de desarrollo Astro |
| `npm run build` | Build SSG → `dist/` |
| `npm run preview` | Preview del build |

## Idiomas y URLs

- `/ca/`, `/es/`, `/en/` (x-default → es)
- 12 landings SEO × 3 idiomas = 36 URLs + 3 home = **39 páginas indexables**. La URL de cada idioma está en `src/constants/pages.json`; al cambiar una, añade la redirección en `vercel.json`

Ver `MIGRATION.md` para detalle de la migración desde React SPA.
