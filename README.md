# Dental Carriches — Web

Web estática para clínica dental con dos sedes (Madrid y Talavera de la Reina).

🔗 [dentalcarriches.es](https://dentalcarriches.es/)

## Stack
HTML5 · CSS3 · JS vanilla · WebP

## Páginas
| Archivo | Descripción |
|---|---|
| `index.html` | Home |
| `odontologia-general` / `implantes` / `ortodoncia` / `estetica-dental` / `protesis-dental` / `odontopediatria` / `endodoncia` / `periodoncia` / `cirugia.html` | Especialidades |
| `sobre-nosotros.html` | La clínica y el equipo |
| `politica-privacidad` / `aviso-legal` / `politica-cookies.html` | Legal |
| `404.html` | Página de error |

## Estructura
```
/
├── index.html
├── styles.css
├── sitemap.xml
├── robots.txt
├── img/
│   └── *.webp
└── *.html
```

## SEO
- Schema.org: `Dentist`, `MedicalProcedure`, `Person` y `FAQPage`
- Sitemap y `robots.txt`
- Meta OG para redes sociales en la portada

## Despliegue
GitHub Actions publica la web en IONOS por SFTP ([deploy.yml](.github/workflows/deploy.yml)).
