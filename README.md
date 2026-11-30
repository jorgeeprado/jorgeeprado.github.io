# Portfolio Profesional — Jorge Prado Novillo

Web estática publicada en **[jorgeeprado.github.io](https://jorgeeprado.github.io/)** y desarrollada sin frameworks externos ni pasos de compilación (`HTML5`, `CSS3` y `Vanilla JS`).

## Características destacadas

- **Identidad dual editorial**: tema oscuro (`#0A0A0C` + `#DC2626`) y tema claro (`#FAFAFA` + `#1D4ED8`), respetando `prefers-reduced-motion` y pantallas táctiles.
- **Casos reales de e-commerce e ingeniería**:
  - Simulador de concurrencia PostgreSQL (`SELECT ... FOR UPDATE` vs race condition en control de aforo).
  - Escáner en vivo de mercado secundario (`HTTP/2 -> Media móvil -> Filtro Anti-Scam`) para VintedRadar.
  - Pull Request interactiva (`PR #58`) con detección y resolución al vuelo de incumplimiento arquitectónico (`RNF-09`).
- **Navegación y exploración avanzada**: diagramas SVG con flujo de datos animable, ScrollSpy, barra de progreso, paleta rápida `Ctrl+K` / `Cmd+K`, mini-terminal con autocompletado (`Tab`) e historial, reloj en tiempo real (`Europe/Madrid`) y modo plano técnico (`Blueprint`).

## Estructura del repositorio

```text
jorgeeprado.github.io/
├── .gitignore                        # Exclusiones de sistema operativo y editores
├── .nojekyll                         # Sirve los archivos estáticos directamente en GitHub Pages
├── index.html                        # Estructura semántica, metadatos Open Graph y contenido
├── styles.css                        # Sistema de diseño, temas, responsive y modo Blueprint
├── app.js                            # Proyectos, SVG, simuladores, paleta Ctrl+K y terminal
├── README.md                         # Documentación del proyecto
└── assets/
    ├── jorge.jpg                     # Fotografía de perfil del autor
    ├── cerca-logo.jpg                # Emblema oficial del proyecto CERCA (CoLab COLOURS)
    └── CV_Jorge_Prado_Novillo.pdf    # Currículum descargable en PDF
```

## Previsualización en local

```bash
python -m http.server 8000
```

Abrir `http://localhost:8000` en el navegador.

---
Engineered by Jorge Prado Novillo · ESI-UCLM
