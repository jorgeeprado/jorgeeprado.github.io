(() => {
  "use strict";

  /* --------------------------------------------------------------------------
     1. Datos reales auditados de proyectos
     -------------------------------------------------------------------------- */
  const SVG_DEFS = `<defs><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--accent-bright)"/></marker></defs>`;

  function enhanceSvgMarkup(svg, key) {
    const markerId = `arr-${key}`;
    return svg
      .replace(/id="arr"/g, `id="${markerId}"`)
      .replace(/url\(#arr\)/g, `url(#${markerId})`)
      .replace(/<rect /g, '<rect class="svg-node" ')
      .replace(/<path ([^>]*marker-end=)/g, '<path class="svg-flow-line" $1');
  }

  const RAW_SVG_DIAGRAMS = {
    vinted: `
      <svg viewBox="0 0 700 185" width="100%" aria-label="Diagrama de arquitectura de VintedRadar">
        ${SVG_DEFS}
        <g fill="none" stroke="currentColor" stroke-width="1.4" font-family="JetBrains Mono, monospace" font-size="10">
          <rect x="8" y="45" width="144" height="90" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="20" y="72" fill="var(--accent-bright)" stroke="none" font-weight="700">INGESTA HTTP/2</text>
          <text x="20" y="92" fill="var(--text-muted)" stroke="none">HTTPX + Selectolax</text>
          <text x="20" y="110" fill="var(--text-dim)" stroke="none">Jitter + Auto-Cookie</text>

          <path d="M152 90h26" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="182" y="45" width="154" height="90" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="194" y="72" fill="var(--accent-bright)" stroke="none" font-weight="700">MATCHER &amp; SCORING</text>
          <text x="194" y="92" fill="var(--text-muted)" stroke="none">Marcas · Tallas · Scam</text>
          <text x="194" y="110" fill="var(--text-dim)" stroke="none">Media móvil + Bajadas</text>

          <path d="M336 90h26" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="366" y="45" width="146" height="90" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="378" y="72" fill="var(--accent-bright)" stroke="none" font-weight="700">SQLITE (WAL)</text>
          <text x="378" y="92" fill="var(--text-muted)" stroke="none">Thread-safe Store</text>
          <text x="378" y="110" fill="var(--text-dim)" stroke="none">v2: Postgres / Alembic</text>

          <path d="M512 70h26M512 110h26" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="542" y="25" width="148" height="58" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="554" y="50" fill="var(--text)" stroke="none" font-weight="700">WEB PWA</text>
          <text x="554" y="68" fill="var(--text-muted)" stroke="none">FastAPI + SPA</text>

          <rect x="542" y="98" width="148" height="58" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="554" y="123" fill="var(--text)" stroke="none" font-weight="700">TELEGRAM BOT</text>
          <text x="554" y="141" fill="var(--text-muted)" stroke="none">Alertas + 1-Click</text>
        </g>
      </svg>`,
    pozuelo: `
      <svg viewBox="0 0 700 180" width="100%" aria-label="Diagrama backend Club Balonmano Pozuelo">
        ${SVG_DEFS}
        <g fill="none" stroke="currentColor" stroke-width="1.4" font-family="JetBrains Mono, monospace" font-size="10">
          <rect x="10" y="48" width="150" height="84" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="22" y="75" fill="var(--accent-bright)" stroke="none" font-weight="700">NEXT.JS 16 + i18n</text>
          <text x="22" y="95" fill="var(--text-muted)" stroke="none">Portal Socio &amp; Web</text>
          <text x="22" y="113" fill="var(--text-dim)" stroke="none">Vercel · CORS estricto</text>

          <path d="M160 90h24" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="188" y="34" width="190" height="112" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="200" y="60" fill="var(--accent-bright)" stroke="none" font-weight="700">STRAPI 5 (RENDER)</text>
          <text x="200" y="80" fill="var(--text-muted)" stroke="none">Rate-Limit IP Middleware</text>
          <text x="200" y="98" fill="var(--text-muted)" stroke="none">RBAC Público vs Puerta</text>
          <text x="200" y="116" fill="var(--text-muted)" stroke="none">Plugin CSV Socios</text>
          <text x="200" y="134" fill="var(--text-dim)" stroke="none">PROXY_MAX_IPS=3</text>

          <path d="M378 68h26M378 114h26" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="408" y="24" width="280" height="62" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="422" y="48" fill="var(--text)" stroke="none" font-weight="700">POSTGRESQL (SUPABASE)</text>
          <text x="422" y="68" fill="var(--text-muted)" stroke="none">SELECT ... FOR UPDATE (500 plazas)</text>

          <rect x="408" y="96" width="280" height="58" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="422" y="120" fill="var(--text)" stroke="none" font-weight="700">SUPABASE STORAGE (S3)</text>
          <text x="422" y="139" fill="var(--text-muted)" stroke="none">Media persistente entre deploys</text>
        </g>
      </svg>`,
    sescam: `
      <svg viewBox="0 0 700 185" width="100%" aria-label="Arquitectura multimódulo SESCAM ISO II">
        ${SVG_DEFS}
        <g fill="none" stroke="currentColor" stroke-width="1.4" font-family="JetBrains Mono, monospace" font-size="10">
          <rect x="10" y="44" width="160" height="96" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="22" y="70" fill="var(--accent-bright)" stroke="none" font-weight="700">CLIENT / FRONTEND</text>
          <text x="22" y="90" fill="var(--text-muted)" stroke="none">SescamWebPortalServer</text>
          <text x="22" y="108" fill="var(--text-muted)" stroke="none">SescamBackendGateway</text>
          <text x="22" y="126" fill="var(--text-dim)" stroke="none">HTTP 127.0.0.1:8080</text>

          <path d="M170 92h26" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="200" y="30" width="182" height="124" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="212" y="55" fill="var(--accent-bright)" stroke="none" font-weight="700">COMMON INTERFACES</text>
          <text x="212" y="76" fill="var(--text-muted)" stroke="none">DTOs · Enums · Puertos</text>
          <text x="212" y="95" fill="var(--text-muted)" stroke="none">Regla RNF-09:</text>
          <text x="212" y="113" fill="var(--text-dim)" stroke="none">0 acoplamiento directo</text>
          <text x="212" y="131" fill="var(--text-dim)" stroke="none">entre los 7 módulos</text>

          <path d="M382 92h26" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="412" y="24" width="276" height="70" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="426" y="48" fill="var(--text)" stroke="none" font-weight="700">MÓDULO 3 (MI MÓDULO)</text>
          <text x="426" y="68" fill="var(--text-muted)" stroke="none">Informes · DICOM · Consentimiento</text>

          <rect x="412" y="102" width="276" height="58" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="426" y="126" fill="var(--text)" stroke="none" font-weight="700">+ 6 MÓDULOS + E2E SUITE</text>
          <text x="426" y="144" fill="var(--text-muted)" stroke="none">JUnit 5 · Mockito · 11 artefactos</text>
        </g>
      </svg>`,
    tysweb: `
      <svg viewBox="0 0 700 185" width="100%" aria-label="Arquitectura microservicios TySWeb2627">
        ${SVG_DEFS}
        <g fill="none" stroke="currentColor" stroke-width="1.4" font-family="JetBrains Mono, monospace" font-size="10">
          <rect x="10" y="26" width="160" height="60" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="22" y="51" fill="var(--accent-bright)" stroke="none" font-weight="700">FEAYTO2 (ANGULAR 22)</text>
          <text x="22" y="70" fill="var(--text-muted)" stroke="none">SSR · Leaflet · 2FA QR</text>

          <rect x="10" y="98" width="160" height="60" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="22" y="123" fill="var(--accent-bright)" stroke="none" font-weight="700">FEUS (ANGULAR 18)</text>
          <text x="22" y="142" fill="var(--text-muted)" stroke="none">Portal Alquiler :4201</text>

          <path d="M170 56h34M170 128h34" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="208" y="20" width="236" height="68" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="222" y="45" fill="var(--text)" stroke="none" font-weight="700">BEUSU (:8080 · Spring Boot)</text>
          <text x="222" y="65" fill="var(--text-muted)" stroke="none">JWT · 2FA TOTP · Stripe · SMTP</text>

          <rect x="208" y="98" width="236" height="68" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="222" y="123" fill="var(--text)" stroke="none" font-weight="700">BEALQUILERES (:8081)</text>
          <text x="222" y="143" fill="var(--text-muted)" stroke="none">WS · SSE · CartoCiudad · Simulador</text>

          <path d="M326 88v10M444 54h30M444 132h30" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="478" y="44" width="210" height="96" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="492" y="72" fill="var(--accent-bright)" stroke="none" font-weight="700">MYSQL DUAL SCHEMA</text>
          <text x="492" y="94" fill="var(--text-muted)" stroke="none">tysweb2627usuarios</text>
          <text x="492" y="114" fill="var(--text-muted)" stroke="none">tysweb2627alquileres</text>
        </g>
      </svg>`,
    qr: `
      <svg viewBox="0 0 700 170" width="100%" aria-label="Flujo óptico QR Video Streaming">
        ${SVG_DEFS}
        <g fill="none" stroke="currentColor" stroke-width="1.4" font-family="JetBrains Mono, monospace" font-size="10">
          <rect x="12" y="40" width="178" height="90" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="24" y="68" fill="var(--accent-bright)" stroke="none" font-weight="700">EMISOR (CAMERAX)</text>
          <text x="24" y="88" fill="var(--text-muted)" stroke="none">Captura YUV -&gt; JPEG</text>
          <text x="24" y="106" fill="var(--text-dim)" stroke="none">Base64 + ZXing Matrix</text>

          <path d="M190 85h68" stroke="var(--accent-bright)" stroke-dasharray="4 4" marker-end="url(#arr)"/>
          <text x="195" y="75" fill="var(--text-dim)" stroke="none" font-size="9.5">CANAL ÓPTICO</text>

          <rect x="262" y="40" width="184" height="90" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="274" y="68" fill="var(--accent-bright)" stroke="none" font-weight="700">RECEPTOR (ML KIT)</text>
          <text x="274" y="88" fill="var(--text-muted)" stroke="none">Detección Barcode</text>
          <text x="274" y="106" fill="var(--text-dim)" stroke="none">Decodificación Frame</text>

          <path d="M446 85h40" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="490" y="40" width="196" height="90" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="502" y="68" fill="var(--text)" stroke="none" font-weight="700">STREAM RENDER</text>
          <text x="502" y="88" fill="var(--text-muted)" stroke="none">Reconstrucción Bitmap</text>
          <text x="502" y="106" fill="var(--text-dim)" stroke="none">Sin Wi-Fi ni Datos</text>
        </g>
      </svg>`,
    tpv: `
      <svg viewBox="0 0 700 165" width="100%" aria-label="Arquitectura WPF TPVComida">
        ${SVG_DEFS}
        <g fill="none" stroke="currentColor" stroke-width="1.4" font-family="JetBrains Mono, monospace" font-size="10">
          <rect x="12" y="38" width="196" height="90" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="24" y="65" fill="var(--accent-bright)" stroke="none" font-weight="700">VIEWS (XAML WPF)</text>
          <text x="24" y="85" fill="var(--text-muted)" stroke="none">Entrantes · Platos · Bebidas</text>
          <text x="24" y="104" fill="var(--text-dim)" stroke="none">Postres · Clientes · Pedidos</text>

          <path d="M208 83h32" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="244" y="38" width="204" height="90" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="256" y="65" fill="var(--accent-bright)" stroke="none" font-weight="700">USER CONTROLS</text>
          <text x="256" y="85" fill="var(--text-muted)" stroke="none">KeypadControl · ProductCard</text>
          <text x="256" y="104" fill="var(--text-dim)" stroke="none">TicketList · TimeWheelPicker</text>

          <path d="M448 83h32" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="484" y="38" width="204" height="90" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="496" y="65" fill="var(--text)" stroke="none" font-weight="700">DOMAIN &amp; THEMES</text>
          <text x="496" y="85" fill="var(--text-muted)" stroke="none">Pedidos · 14 Alérgenos</text>
          <text x="496" y="104" fill="var(--text-dim)" stroke="none">DarkMode / LightMode</text>
        </g>
      </svg>`,
    badminton: `
      <svg viewBox="0 0 700 165" width="100%" aria-label="Arquitectura en capas Gestor Bádminton">
        ${SVG_DEFS}
        <g fill="none" stroke="currentColor" stroke-width="1.4" font-family="JetBrains Mono, monospace" font-size="10">
          <rect x="12" y="38" width="196" height="90" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="24" y="65" fill="var(--accent-bright)" stroke="none" font-weight="700">PRESENTACIÓN (.NET 8)</text>
          <text x="24" y="85" fill="var(--text-muted)" stroke="none">MainFrame · FrmJugadoras</text>
          <text x="24" y="104" fill="var(--text-dim)" stroke="none">FrmGestionarPaises</text>

          <path d="M208 83h32" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="244" y="38" width="204" height="90" rx="8" fill="var(--surface)" stroke="var(--accent-border)"/>
          <text x="256" y="65" fill="var(--accent-bright)" stroke="none" font-weight="700">DOMINIO &amp; DAOS</text>
          <text x="256" y="85" fill="var(--text-muted)" stroke="none">CountryDAO · TorneoDAO</text>
          <text x="256" y="104" fill="var(--text-dim)" stroke="none">JugadoraDAO · Entidades</text>

          <path d="M448 83h32" stroke="var(--accent-bright)" marker-end="url(#arr)"/>

          <rect x="484" y="38" width="204" height="90" rx="8" fill="var(--surface)" stroke="var(--border-strong)"/>
          <text x="496" y="65" fill="var(--text)" stroke="none" font-weight="700">MYSQL (DBBROKER)</text>
          <text x="496" y="85" fill="var(--text-muted)" stroke="none">Singleton DBBroker</text>
          <text x="496" y="104" fill="var(--text-dim)" stroke="none">MySql.Data 9.2.0</text>
        </g>
      </svg>`
  };

  const SVG_DIAGRAMS = Object.fromEntries(
    Object.entries(RAW_SVG_DIAGRAMS).map(([k, v]) => [k, enhanceSvgMarkup(v, k)])
  );

  const FEATURED_PROJECTS = [
    {
      id: "vinted-radar",
      spotlight: true,
      title: "VintedRadar — Motor de Inteligencia y Web PWA",
      role: "Autor único y arquitecto completo · 22 commits · +18.800 líneas en src/",
      status: "En producción",
      statusClass: "badge-done",
      visibility: "Repo privado · Demo/código bajo petición",
      categories: ["backend", "ecommerce", "ui"],
      summary: "Plataforma personal autónoma para monitorizar en tiempo real el mercado secundario de streetwear (Scuffers, Cold Culture, Nude Project, Yuxus, Fake Gods, TwoJeys). Combina scraping asíncrono HTTP/2 anti-ban, indexación estadística de precios en SQLite WAL, bot bidireccional en Telegram y un Dashboard Web interactivo (SPA/PWA).",
      stack: ["Python 3.12+", "FastAPI", "HTTPX (HTTP/2)", "Selectolax", "SQLite (WAL)", "APScheduler", "Telegram Bot API", "Web SPA / PWA", "Docker"],
      diagram: SVG_DIAGRAMS.vinted,
      repoUrl: null,
      overview: [
        "Resuelve la latencia y el ruido de buscar oportunidades reales en Vinted automatizando la captura por orden cronológico, normalizando marcas y filtrando tallas o falsificaciones.",
        "El motor activo en src/mvp/ (>11.600 líneas) sirve simultáneamente el scraper programado, el bot de Telegram y una web SPA instalable como PWA en móvil.",
        "En paralelo incluye una evolución modular v2 (src/core/, src/filters/, src/ingest/, alembic/) con SQLAlchemy 2.0 async, modelos para PostgreSQL 16 (índices GIN/BRIN), Redis, ARQ y Playwright como circuito de respaldo."
      ],
      contributions: [
        "Diseño integral del scraper resiliente con jitter anti-ban, auto-recuperación de cookies desde cabeceras Set-Cookie y lectura de estado hidratado.",
        "Motor analítico Closet Sniper: medias móviles por marca/categoría, detección de bajadas de precio, detector de posibles estafas y calculadora de lotes/reventa.",
        "API REST con FastAPI, soporte de red LAN/túnel remoto, interfaz web PWA responsive y batería exhaustiva de tests unitarios, integración y adversariales en pytest."
      ]
    },
    {
      id: "bm-pozuelo",
      spotlight: false,
      title: "Club Balonmano Pozuelo — Web & E-Commerce",
      role: "Desarrollador Backend · 16 commits propios · 6 PRs · 3 revisiones",
      status: "Fase final",
      statusClass: "badge-progress",
      visibility: "Repo privado (Raul-uclm)",
      categories: ["backend", "ecommerce"],
      summary: "Backend y núcleo de datos para el club de balonmano de Liga Guerreras Iberdrola. Portal bilingüe, control de aforo del pabellón (500 plazas) sin sobreventas, rol Puerta para control de acceso, portal del socio, tienda y patrocinios.",
      stack: ["Strapi 5.57", "TypeScript", "Node.js", "PostgreSQL (Supabase)", "Supabase Storage S3", "Render", "Next.js 16 / React 19"],
      diagram: SVG_DIAGRAMS.pozuelo,
      repoUrl: null,
      overview: [
        "Digitaliza la relación con socios, afición y patrocinadores de un club de primera división nacional con picos concurrentes en días de partido.",
        "Separa la capa de presentación (Next.js 16 + next-intl en Vercel) del servidor Strapi 5 en Render conectado a PostgreSQL y S3 en Supabase."
      ],
      contributions: [
        "Endurecimiento de seguridad (T04): creación programática de permisos públicos mínimos y rol específico Puerta para acceso restringido en taquilla.",
        "Middleware de rate limiting en memoria por IP en rutas críticas de socios y patrocinios, además de restricción CORS por variables de entorno y PROXY_MAX_IPS=3 en Render.",
        "Prevención de condiciones de carrera en el aforo (500 plazas) mediante bloqueo pesimista SELECT ... FOR UPDATE en transacciones PostgreSQL y plugin de exportación CSV de socios."
      ]
    },
    {
      id: "sescam-iso2",
      spotlight: false,
      title: "Sistema de Radiodiagnóstico SESCAM (ISO II)",
      role: "Project Manager, Arquitecto de Integración, Revisor en GitHub & Dev Módulo 3",
      status: "Fase final",
      statusClass: "badge-progress",
      visibility: "Repo público en GitHub",
      categories: ["backend", "pm"],
      summary: "Sistema empresarial multimódulo de gestión clínica y radiodiagnóstico (7 módulos de negocio desacoplados + contratos comunes + gateway + portal web HTTP). Lideré la planificación PUD, las revisiones de PRs y la integración E2E.",
      stack: ["Java 17 LTS", "Apache Maven (11 módulos)", "JUnit 5", "Mockito 5", "PUD / SDD", "HTTP Portal"],
      diagram: SVG_DIAGRAMS.sescam,
      repoUrl: "https://github.com/jorgeeprado/2026-ISO2-3B2.02",
      overview: [
        "Proyecto de Ingeniería del Software II desarrollado por un equipo de 7 integrantes bajo Proceso Unificado de Desarrollo (PUD) y Spec-Driven Development.",
        "La arquitectura impone RNF-09: cero dependencias directas entre módulos de negocio; toda comunicación pasa por modulo-common-interfaces."
      ],
      contributions: [
        "Gestión del repositorio y entregas: 62 commits propios, 22 PRs creadas, 24 PRs supervisadas y mergeadas, 18 comentarios de revisión y liberación SemVer v0.4.0 en los 11 módulos.",
        "Desarrollo completo del Módulo 3 (modulo-realizacion-informes-dicom): realización de pruebas, consentimiento informado, informes clínicos, visor DICOM e integración con alertas críticas.",
        "Reestructuración física Cliente-Servidor (PR #58) y cableado E2E entre SescamBackendGateway, SescamWebPortalServer y la suite SescamEndToEndIntegrationTest (PR #84)."
      ]
    },
    {
      id: "tysweb-2627",
      spotlight: false,
      title: "Plataforma Municipal de Movilidad (TySWeb2627)",
      role: "Desarrollador Full-Stack · 14 commits de arquitectura y negocio",
      status: "Completado",
      statusClass: "badge-done",
      visibility: "Repo público en GitHub",
      categories: ["backend", "ecommerce", "ui"],
      summary: "Aplicación municipal distribuida para alta de ciudadanos, creación y compra de flota con Stripe, gestión de estaciones en mapas Leaflet, prerreserva y ciclo completo de alquiler de vehículos en tiempo real.",
      stack: ["Java 17 / 21", "Spring Boot 4.1.1", "MySQL", "JWT + 2FA QR", "Stripe", "WebSockets / SSE", "Angular 22 SSR", "Angular 18", "Leaflet"],
      diagram: SVG_DIAGRAMS.tysweb,
      repoUrl: "https://github.com/jorgeeprado/TySWeb2627",
      overview: [
        "Arquitectura desacoplada en dos servicios Spring Boot independientes (beusu en :8080 y bealquileres en :8081) sobre esquemas MySQL propios.",
        "Integra dos clientes web Angular diferenciados: portal de administración municipal (feayto2 con Angular 22 SSR) y portal ciudadano (feus en Angular 18)."
      ],
      contributions: [
        "Backend beusu: autenticación con JWT (HS256), 2FA con Google Authenticator y QR, recuperación de contraseña con caducidad de tokens, envío SMTP y validación IDEE.",
        "Flujo de pagos Stripe con endpoints prepay y confirm antifraude sincronizado con prerreservas de bicicletas en bealquileres.",
        "Actualizaciones en tiempo real con WebSockets y SSE, interceptores de auditoría y autenticación inter-backend, y consumo de APIs cartográficas CartoCiudad."
      ]
    },
    {
      id: "qr-streaming",
      spotlight: false,
      title: "QR Video Streaming (Multimedia Android)",
      role: "Co-autor y desarrollador Android · 5/9 commits",
      status: "Completado",
      statusClass: "badge-done",
      visibility: "Repo privado · Demo/código bajo petición",
      categories: ["ui"],
      summary: "Aplicación Android experimental capaz de transmitir vídeo en tiempo real sin red ni Wi-Fi, codificando frames comprimidos en códigos QR dinámicos desde un Emisor hacia un Receptor óptico.",
      stack: ["Java 11", "Android SDK", "CameraX", "ZXing Core", "Google ML Kit Barcode", "Gradle Kotlin DSL"],
      diagram: SVG_DIAGRAMS.qr,
      repoUrl: null,
      overview: [
        "Explora la transmisión óptica de datos multimedia dispositivo-a-dispositivo usando únicamente cámara y pantalla.",
        "Permite alternar entre modo Emisor y Receptor con gestión de permisos de cámara en tiempo real."
      ],
      contributions: [
        "Implementación de captura YUV con CameraX, compresión JPEG, codificación Base64 y generación de matrices QR mediante método auxiliar sobre ZXing Core.",
        "Lector receptor basado en Google ML Kit Barcode Scanning y reconstrucción continua de bitmaps en pantalla."
      ]
    },
    {
      id: "tpv-comida",
      spotlight: false,
      title: "TPVComida — Terminal Punto de Venta (IPO I)",
      role: "Co-desarrollador UI/UX & Catálogo · WPF (.NET 8)",
      status: "Completado",
      statusClass: "badge-done",
      visibility: "Repo privado (IvanMB07)",
      categories: ["ui", "ecommerce"],
      summary: "Aplicación de escritorio orientada a hostelería táctil para gestión de pedidos, clientes, catálogo por categorías, ticket interactivo y control visual de los 14 alérgenos alimentarios oficiales.",
      stack: ["C#", ".NET 8", "WPF (XAML)", "UserControls", "ThemeManager (Dark / Light)"],
      diagram: SVG_DIAGRAMS.tpv,
      repoUrl: null,
      overview: [
        "Diseñada aplicando principios de Interacción Persona-Ordenador para reducir errores en barra y sala mediante controles visuales claros.",
        "Soporta cambio dinámico entre tema claro y oscuro con recursos e iconos adaptados."
      ],
      contributions: [
        "Desarrollo de vistas de catálogo (Entrantes, Platos, Bebidas, Postres) y vista global de productos.",
        "Integración visual completa de los 14 alérgenos oficiales y adaptación de recursos gráficos sobre controles reutilizables."
      ]
    },
    {
      id: "badminton-db",
      spotlight: false,
      title: "Gestor Deportivo de Bádminton (Bases de Datos)",
      role: "Co-desarrollador Backend & Capa de Persistencia DAO",
      status: "Completado",
      statusClass: "badge-done",
      visibility: "Repo privado (Alberto353)",
      categories: ["backend"],
      summary: "Aplicación de escritorio en C# y MySQL para administrar países, torneos y jugadoras mediante arquitectura en tres capas y patrón Singleton de conexión.",
      stack: ["C#", ".NET 8", "Windows Forms", "MySQL", "MySql.Data 9.2.0", "Patrón DBBroker + DAO"],
      diagram: SVG_DIAGRAMS.badminton,
      repoUrl: null,
      overview: [
        "Sistema relacional para registro, consulta y mantenimiento de torneos y fichas de jugadoras vinculadas a país mediante claves foráneas.",
        "Separa claramente la interfaz WinForms de las entidades de dominio y sus DAOs especializados."
      ],
      contributions: [
        "Implementación de clases de dominio y persistencia (Jugadora, JugadoraDAO) integradas sobre el gestor único de conexiones DBBroker.",
        "Validación de integridad entre entidades e inserciones/consultas SQL contra base de datos MySQL."
      ]
    }
  ];

  const SECONDARY_PROJECTS = [
    {
      id: "fantasyliga",
      title: "FantasyLiga (iso2025sql)",
      course: "ISO I · Java + MySQL",
      status: "Completado",
      statusClass: "badge-done",
      summary: "Sistema de liga fantasy en 3 capas (Presentación / Dominio / Persistencia) conectado a MySQL (iso2025sql) mediante JDBC y Singleton Agente.",
      stack: ["Java", "JDBC", "MySQL", "3 Capas"],
      overview: [
        "Incluye gestión de mercado de fichajes, control de saldo de mánagers, transacciones, notificaciones y excepciones de dominio personalizadas."
      ],
      contributions: [
        "Implementación de capa de dominio y acceso a datos con Singleton Agente sobre JDBC contra esquema MySQL propio."
      ]
    },
    {
      id: "b3r-eda",
      title: "Árbol B3R & Estructuras Avanzadas",
      course: "EDA · Estructuras de Datos",
      status: "Completado",
      statusClass: "badge-done",
      summary: "Implementación desde cero en Java de un árbol B3R (B3RTree y B3RNode), batería de operaciones y documentación Javadoc completa.",
      stack: ["Java", "Árboles B3R", "Javadoc", "Algoritmia"],
      overview: [
        "Estructura arbórea no lineal diseñada para inserciones, búsquedas y mantenimiento equilibrado con trazabilidad de operaciones."
      ],
      contributions: [
        "Codificación de nodos y árbol B3R junto a pruebas sobre múltiples ficheros de operaciones y generación de documentación HTML."
      ]
    },
    {
      id: "eco-robot",
      title: "Robot Autónomo PWM & Sensores IR",
      course: "Estructura de Computadores · 2024_ECo_Project",
      status: "Completado",
      statusClass: "badge-done",
      summary: "Sistema embebido en C++ sobre Arduino Zero (PlatformIO / atmelsam) con driver PWM para servos, sensores infrarrojos y control de parada por luz.",
      stack: ["C++", "Arduino", "PlatformIO", "PWM / IR"],
      overview: [
        "Controla la trayectoria mediante tabla de tiempos y estados, lectura de sensores digitales IR, sensores analógicos de luz y avisador acústico."
      ],
      contributions: [
        "Programación directa en C++ sobre hardware real calibrando pulsos PWM (Adafruit PWM Servo Driver) y temporización no bloqueante con millis()."
      ]
    },
    {
      id: "cerca-proto",
      title: "CERCA — Middleware Salud Rural",
      course: "CoLab Hackathon COLOURS",
      status: "Completado",
      statusClass: "badge-done",
      hasCercaLogo: true,
      summary: "Prototipo interactivo multi-rol (Médico / Administración / Paciente y Familia) de middleware vía API sobre Mambrino XXI basado en el índice IDP.",
      stack: ["HTML5", "Tailwind CSS", "JavaScript", "API Middleware"],
      overview: [
        "Demuestra en navegador el circuito completo de agrupación de citas rurales según rutas de autobús, confirmación tipo Bizum y red de apoyo RACI."
      ],
      contributions: [
        "Co-diseño de la arquitectura middleware vía API y prototipado interactivo de flujos para médicos rurales, administración y familias."
      ]
    }
  ];

  const CASE_STUDIES = {
    pozuelo: {
      kicker: "COMERCIO ELECTRÓNICO & CONTROL DE AFORO · CLUB BALONMANO POZUELO",
      title: "Bloqueo pesimista en PostgreSQL y seguridad perimetral en Strapi 5",
      points: [
        "<strong>Problema:</strong> En partidos clave de Liga Guerreras Iberdrola (aforo limitado a 500 plazas), dos socios podían confirmar asistencia al mismo instante y provocar sobreventa.",
        "<strong>Solución backend:</strong> Transacción SQL con bloqueo de fila (<code>SELECT ... FOR UPDATE</code> en PostgreSQL) antes de contar ocupadas e insertar la confirmación.",
        "<strong>Seguridad añadida:</strong> Middleware de <em>rate limiting</em> por IP en Strapi, restricción de CORS por dominio de Vercel y rol específico <code>Puerta</code> para la lista alfabética de acceso."
      ],
      filename: "backend/src/api/socio/controllers/socio.ts",
      lang: "TypeScript · Strapi + PostgreSQL",
      code: `const bloquearPartido = async (strapi, trx, partidoId: number) => {
  const cliente = String(strapi.db.config?.connection?.client ?? '');
  if (cliente.includes('sqlite')) return;

  const { tableName } = strapi.db.metadata.get('api::partido.partido');
  await strapi.db
    .connection(tableName)
    .transacting(trx)
    .where('id', partidoId)
    .forUpdate() // Bloqueo exclusivo hasta commit/rollback
    .first('id');
};`
    },
    tysweb: {
      kicker: "PASARELA STRIPE & AUTENTICACIÓN ANTIFRAUDE · TYSWEB2627",
      title: "Flujo sincronizado prepay -> prerreserva -> confirm con 2FA TOTP",
      points: [
        "<strong>Problema:</strong> Desacoplar la reserva temporal de flota (<code>bealquileres</code>) del cobro y autenticación de usuarios (<code>beusu</code>) evitando pagos huérfanos.",
        "<strong>Solución distribuida:</strong> Creación de intención de pago en Stripe (<code>prepay</code>), prerreserva sincronizada inter-servicio y confirmación atómica verificada (<code>confirm</code>).",
        "<strong>Seguridad de cuenta:</strong> Tokens JWT firmados (HS256), verificación en 2 pasos con Google Authenticator (QR) y caducidad independiente para activación y recuperación."
      ],
      filename: "beusu/.../services/PaymentsService.java",
      lang: "Java · Spring Boot + Stripe",
      code: `// Flujo antifraude desacoplado entre beusu (:8080) y bealquileres (:8081)
1. POST /payments/prepay   -> Valida JWT + crea PaymentIntent en Stripe
2. POST /alquileres/prerreserva -> Bloquea bicicleta temporalmente
3. POST /payments/confirm  -> Verifica estado real en Stripe API
                           -> Persiste Compra y confirma alta/alquiler`
    },
    vinted: {
      kicker: "INTELIGENCIA DE PRECIOS & MERCADO SECUNDARIO · VINTEDRADAR",
      title: "Scraper HTTP/2 resiliente, valoración estadística y PWA en tiempo real",
      points: [
        "<strong>Problema:</strong> Las oportunidades reales de streetwear desaparecen en minutos y las APIs internas cambian cookies o aplican bloqueos por patrón.",
        "<strong>Solución de ingesta:</strong> Cliente HTTP/2 con <em>jitter</em> aleatorio, auto-curación de cookies vía <code>Set-Cookie</code> y parsing rápido del estado hidratado con Selectolax.",
        "<strong>Valoración comercial:</strong> Cálculo continuo de precio medio por marca/prenda, detección de bajadas de precio, reglas anti-estafa y despacho simultáneo a Telegram y Web PWA."
      ],
      filename: "src/mvp/api.py & src/mvp/store.py",
      lang: "Python 3.12 · FastAPI + SQLite WAL",
      code: `# Persistencia concurrente segura entre bot/scheduler y API REST
conn = sqlite3.connect(db_path, check_same_thread=False)
conn.execute("PRAGMA journal_mode=WAL;")
conn.execute("PRAGMA synchronous=NORMAL;")

# Despacho en paralelo tras matching de reglas y precio objetivo
-> Telegram Bot (botón rápido + foto)
-> FastAPI /api/items (dashboard SPA / PWA)`
    }
  };

  const WORKFLOW_PILLARS = {
    pud: {
      title: "Gobernanza técnica, Proceso Unificado (PUD) y Releases SemVer",
      description: "En proyectos de equipo grande (como los 7 integrantes y 11 módulos Maven de SESCAM en ISO II), la claridad organizativa evita cuellos de botella en las últimas semanas.",
      checks: [
        "Documentos vivos en la raíz del repositorio (CONTEXT.md, DECISIONS.md con ADRs y PLAN.md) para que cada miembro conozca las reglas de negocio y la arquitectura sin ambigüedades.",
        "Trazabilidad estricta 1 Requisito Funcional : 1 Caso de Uso : 1 Rama feature : 1 Pull Request.",
        "Gestión de versiones SemVer (release v0.4.0 en los 11 módulos del reactor Maven y apertura limpia del ciclo 0.5.0-SNAPSHOT)."
      ]
    },
    review: {
      title: "Code Review constructiva y desacoplamiento por interfaces",
      description: "Revisar código no consiste en buscar errores por ego, sino en proteger al equipo contra regresiones, acoplamientos ocultos y brechas de seguridad.",
      checks: [
        "Supervisión activa en GitHub: 24 Pull Requests revisadas e integradas en 2026-ISO2-3B2.02 y revisiones de infraestructura/seguridad en web_BmPozuelo.",
        "Cumplimiento estricto de contratos en modulo-common-interfaces para que cada módulo pueda probarse de forma aislada con JUnit 5 y Mockito.",
        "Validación de puntos críticos antes de mergear: tipos TypeScript en Strapi, cabeceras CORS, rate limiting y ausencia de trazas sensibles en producción."
      ]
    },
    moscow: {
      title: "Priorización MoSCoW y entrega bajo restricciones reales",
      description: "Tanto en el reto NTT Data Digital Builders (SHINE) como en CoLab COLOURS (CERCA), el valor real está en saber qué recortar sin romper la experiencia del usuario.",
      checks: [
        "En SHINE: recorte argumentado de 1.920 h iniciales a 14 historias esenciales (1.202 h efectivas en 7 semanas), sustituyendo login y pago online por reserva invitada + QR firmado.",
        "Mitigación proactiva de dependencias externas: definición temprana de contratos API para no bloquear el desarrollo mientras llega el servicio real.",
        "En CERCA: arquitectura en capa middleware sobre sistemas legados (Mambrino XXI) para aportar valor inmediato sin exigir sustituir el software del hospital."
      ]
    }
  };

  const CHALLENGES = [
    {
      id: "c1",
      tag: "RETO 01 // SQL & CONCURRENCIA (BM POZUELO)",
      question: "Solo queda 1 plaza de las 500 del pabellón y dos socios confirman en el mismo milisegundo. ¿Qué estrategia garantiza en PostgreSQL que no haya sobreventa?",
      options: [
        { label: "SELECT ... FOR UPDATE dentro de transacción", ok: true },
        { label: "Hacer un COUNT(*) sin transacción", ok: false },
        { label: "Validarlo únicamente en el botón del frontend", ok: false }
      ],
      unlockTitle: "Raíces y carácter — Valdepeñas (Ciudad Real)",
      unlockText: "Nacido el 6 de mayo de 2005 (21 años). Valoro la cercanía, la humildad y el esfuerzo constante: prefiero escuchar al equipo, proponer soluciones viables y asumir responsabilidad cuando toca remar."
    },
    {
      id: "c2",
      tag: "RETO 02 // LOGÍSTICA DE DATOS (CERCA · COLOURS)",
      question: "Para evitar que un paciente mayor rural viaje 4 veces al mes al hospital sin coche, ¿qué combina el middleware CERCA antes de proponer una cita?",
      options: [
        { label: "Envía 4 SMS automáticos cada lunes", ok: false },
        { label: "Índice de Dispersión (IDP) + horarios de bus rural", ok: true },
        { label: "Asigna siempre el último turno de la tarde", ok: false }
      ],
      unlockTitle: "Deporte y constancia diaria",
      unlockText: "Muy activo en el deporte: entrenamiento de fuerza, running, fútbol y pádel. El hábito de entrenar y competir en equipo se refleja directamente en mi constancia al estudiar y programar."
    },
    {
      id: "c3",
      tag: "RETO 03 // ARQUITECTURA & PM (ISO II SESCAM)",
      question: "¿Qué regla arquitectónica (RNF-09) permite que 7 desarrolladores trabajen y pasen tests en paralelo en un proyecto Java de 11 módulos Maven?",
      options: [
        { label: "Importar clases concretas de persistencia entre módulos", ok: false },
        { label: "Un único archivo Main con toda la lógica", ok: false },
        { label: "Comunicación exclusiva vía interfaces comunes + mocks", ok: true }
      ],
      unlockTitle: "Cómo entiendo la ingeniería en equipo",
      unlockText: "Disfruto organizando repositorios, definiendo contratos claros y ayudando en Code Reviews. La mejor sensación es ver cómo piezas de distintos compañeros encajan sin fricción en una demo E2E."
    }
  ];

  /* --------------------------------------------------------------------------
     2. Utilidades DOM y Tema
     -------------------------------------------------------------------------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const toastEl = $("#toast");
  const toastMsg = $("#toast-message");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastEl || !toastMsg) return;
    toastMsg.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function initTheme() {
    const html = document.documentElement;
    const toggleBtn = $("#theme-toggle");
    const themeLabel = $("#theme-label");
    const themeColorMeta = $('meta[name="theme-color"]');

    const applyTheme = (theme) => {
      html.setAttribute("data-theme", theme);
      if (themeLabel) themeLabel.textContent = theme.toUpperCase();
      if (toggleBtn) {
        toggleBtn.setAttribute(
          "aria-label",
          theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
        );
      }
      if (themeColorMeta) {
        themeColorMeta.setAttribute("content", theme === "dark" ? "#0A0A0C" : "#FAFAFA");
      }
      try {
        localStorage.setItem("jpn-theme", theme);
      } catch (_) {
        // Ignorar si el almacenamiento está restringido
      }
    };

    let saved = "dark";
    try {
      const stored = localStorage.getItem("jpn-theme");
      if (stored === "light" || stored === "dark") saved = stored;
    } catch (_) {
      saved = "dark";
    }
    applyTheme(saved);

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        applyTheme(next);
      });
    }
  }

  function isBlueprintOn() {
    return document.documentElement.getAttribute("data-blueprint") === "on";
  }

  function setBlueprintMode(enabled, notify = true) {
    const next = Boolean(enabled);
    document.documentElement.setAttribute("data-blueprint", next ? "on" : "off");
    const footerBtn = $("#blueprint-footer-btn");
    if (footerBtn) {
      footerBtn.textContent = `Blueprint: ${next ? "ON" : "OFF"}`;
      footerBtn.setAttribute("aria-pressed", String(next));
    }
    if (notify) {
      showToast(
        next
          ? "Modo Blueprint ON: plano técnico activo"
          : "Modo Blueprint OFF: vista editorial restaurada"
      );
    }
  }

  function initMadridClock() {
    const el = $("#madrid-time");
    if (!el) return;
    const fmt = new Intl.DateTimeFormat("es-ES", {
      timeZone: "Europe/Madrid",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
    const update = () => {
      const hhmm = fmt.format(new Date()).padStart(5, "0");
      el.textContent = `${hhmm} CET`;
      el.setAttribute("datetime", hhmm);
    };
    update();
    setInterval(update, 60000);
  }

  /* --------------------------------------------------------------------------
     3. Renderizado de Proyectos y Modales
     -------------------------------------------------------------------------- */
  const ICON_GITHUB = `<svg class="icon-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`;
  const ICON_ARROW = `<svg class="icon-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-7-7 7 7-7 7"/></svg>`;
  const ICON_EXT = `<svg class="icon-xs" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/></svg>`;
  const ICON_CHECK = `<svg class="icon-sm accent-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;

  function renderFeaturedProjects(filter = "all", animateEnter = false) {
    const grid = $("#featured-projects-grid");
    if (!grid) return;

    const filtered = FEATURED_PROJECTS.filter((p) =>
      filter === "all" ? true : p.categories.includes(filter)
    );

    grid.innerHTML = filtered
      .map((p, idx) => {
        const spotlightClass = p.spotlight && filter === "all" ? "is-spotlight" : "";
        const enterClass = animateEnter ? "is-entering" : "";
        const tagsHtml = p.stack.map((t) => `<span>${t}</span>`).join("");
        const repoLink = p.repoUrl
          ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="inline-link">${ICON_GITHUB}<span>Ver código</span>${ICON_EXT}</a>`
          : `<span class="repo-visibility mono">${p.visibility}</span>`;

        const spotlightExtra =
          p.spotlight && filter === "all"
            ? `<div class="spotlight-diagram-box">
                 <div class="spotlight-diagram-caption mono">
                   <span>PROYECTO ESTRELLA · ARQUITECTURA REAL</span>
                   <span>SCRAPER + BOT + WEB PWA</span>
                 </div>
                 ${p.diagram}
               </div>`
            : "";

        return `
          <article class="project-card card-surface reveal ${spotlightClass} ${enterClass}" style="--stagger-index:${idx}" data-project-id="${p.id}">
            <div>
              <div class="project-top">
                <div class="project-badges">
                  ${p.spotlight ? `<span class="status-badge badge-active">Destacado</span>` : ""}
                  <span class="status-badge ${p.statusClass}">${p.status}</span>
                </div>
                ${p.repoUrl ? `<span class="repo-visibility mono">Público en GitHub</span>` : ""}
              </div>

              <h3 class="project-title">${p.title}</h3>
              <div class="project-role mono">${p.role}</div>
              <p class="project-summary">${p.summary}</p>

              <div class="tech-tags mono" style="margin-top: 1rem;">
                ${tagsHtml}
              </div>

              <div class="project-actions" style="margin-top: 1.15rem;">
                <button type="button" class="btn btn-secondary btn-sm open-dossier" data-id="${p.id}">
                  <span>Ver dossier técnico</span>
                  ${ICON_ARROW}
                </button>
                <div class="project-links">${repoLink}</div>
              </div>
            </div>
            ${spotlightExtra}
          </article>
        `;
      })
      .join("");
  }

  function renderSecondaryProjects() {
    const grid = $("#secondary-projects-grid");
    if (!grid) return;

    grid.innerHTML = SECONDARY_PROJECTS.map((p, idx) => {
      const iconBox = p.hasCercaLogo
        ? `<div class="mini-logo-box"><img src="./assets/cerca-logo.jpg" alt="Icono CERCA" class="cerca-logo-img"></div>`
        : "";
      const tags = p.stack.map((s) => `<span>${s}</span>`).join("");

      return `
        <article class="secondary-card card-surface reveal" style="--stagger-index:${idx}">
          <div>
            <div class="secondary-card-head">
              <div>
                <span class="mono muted-label">${p.course}</span>
                <h4>${p.title}</h4>
              </div>
              ${iconBox}
            </div>
            <p style="margin-top: 0.55rem;">${p.summary}</p>
          </div>
          <div>
            <div class="tech-tags mono" style="margin-bottom: 0.75rem;">${tags}</div>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:0.5rem;">
              <span class="status-badge ${p.statusClass}">${p.status}</span>
              <button type="button" class="inline-link open-dossier" data-id="${p.id}" style="background:none;border:none;padding:0;">
                <span>Detalle</span>${ICON_ARROW}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  /* Modal Dossier */
  const modal = $("#project-modal");
  const modalTitle = $("#modal-title");
  const modalSubtitle = $("#modal-subtitle");
  const modalBadges = $("#modal-badges");
  const modalBody = $("#modal-body");
  const modalStack = $("#modal-stack");
  const modalActions = $("#modal-actions");
  let activeProject = null;
  let activeModalTab = "overview";
  let lastTrigger = null;

  function renderModalBody() {
    if (!activeProject || !modalBody) return;

    if (activeModalTab === "overview") {
      modalBody.innerHTML = `
        <p><strong>Rol desempeñado:</strong> ${activeProject.role || activeProject.course}</p>
        <ul>
          ${activeProject.overview.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      `;
    } else if (activeModalTab === "architecture") {
      const diagMarkup = activeProject.diagram
        ? activeProject.id === "vinted-radar"
          ? activeProject.diagram.replace(/arr-vinted/g, "arr-vinted-modal")
          : activeProject.diagram
        : "";
      const diag = diagMarkup
        ? `<div class="diagram-frame">${diagMarkup}</div>`
        : `<p>Arquitectura modular estructurada por capas de presentación, dominio y persistencia desacoplada.</p>`;
      modalBody.innerHTML = `
        ${diag}
        <p><strong>Stack verificado:</strong> ${activeProject.stack.join(" · ")}</p>
      `;
    } else {
      modalBody.innerHTML = `
        <ul>
          ${activeProject.contributions.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      `;
    }
  }

  function openProjectModal(projectId, trigger) {
    const all = [...FEATURED_PROJECTS, ...SECONDARY_PROJECTS];
    const found = all.find((p) => p.id === projectId);
    if (!found || !modal) return;

    activeProject = found;
    activeModalTab = "overview";
    lastTrigger = trigger || document.activeElement;

    modalTitle.textContent = found.title;
    modalSubtitle.textContent = found.summary;
    modalBadges.innerHTML = `
      <span class="status-badge ${found.statusClass}">${found.status}</span>
      <span class="repo-visibility">${found.visibility || found.course}</span>
    `;
    modalStack.innerHTML = found.stack.map((t) => `<span>${t}</span>`).join("");
    modalActions.innerHTML = found.repoUrl
      ? `<a href="${found.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">${ICON_GITHUB}<span>Abrir en GitHub</span>${ICON_EXT}</a>`
      : `<a href="mailto:Jorge.Prado@alu.uclm.es?subject=${encodeURIComponent("Solicitud demo/código: " + found.title)}" class="btn btn-secondary btn-sm">Solicitar demo / código</a>`;

    $$(".modal-tab").forEach((btn) => {
      const isAct = btn.dataset.mtab === "overview";
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", String(isAct));
    });

    renderModalBody();
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modal-close")?.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  /* --------------------------------------------------------------------------
     4. Casos de Estudio E-Commerce + Simulador de Concurrencia + Cómo Trabajo
     -------------------------------------------------------------------------- */
  let simMode = "lock";
  let simRunning = false;
  let simTimers = [];

  function clearSimTimers() {
    simTimers.forEach((t) => clearTimeout(t));
    simTimers = [];
    simRunning = false;
  }

  function buildConcurrencySimulatorHtml() {
    return `
      <div class="sim-box" id="concurrency-sim">
        <div class="sim-header">
          <div class="sim-title-group">
            <h4>Simulador en vivo · Control de aforo del pabellón</h4>
            <span class="mono">Estado inicial: 499 / 500 plazas ocupadas (queda 1 plaza disponible)</span>
          </div>
          <div class="sim-counter-pill mono" id="sim-counter-pill">
            <span>AFORO:</span>
            <span id="sim-count-value">499 / 500</span>
            <span id="sim-verdict">1 LIBRE</span>
          </div>
        </div>

        <div class="sim-controls">
          <div class="sim-mode-toggle" role="group" aria-label="Modo de concurrencia">
            <button type="button" class="sim-mode-btn ${simMode === "race" ? "active" : ""}" data-sim-mode="race">
              Sin bloqueo (Race Condition)
            </button>
            <button type="button" class="sim-mode-btn ${simMode === "lock" ? "active" : ""}" data-sim-mode="lock">
              Con SELECT ... FOR UPDATE (PostgreSQL)
            </button>
          </div>

          <div class="sim-action-btns">
            <button type="button" class="btn btn-primary btn-sm" id="sim-run-btn">Simular 2 socios a la vez</button>
            <button type="button" class="btn btn-secondary btn-sm" id="sim-reset-btn">Reiniciar</button>
          </div>
        </div>

        <div class="sim-grid">
          <div class="sim-lanes">
            <div class="sim-lane">
              <div class="sim-lane-head mono">
                <strong>Petición 1 · Socio A</strong>
                <span class="sim-lane-state" id="sim-state-a">IDLE</span>
              </div>
              <div class="sim-bar-track"><div class="sim-bar-fill" id="sim-bar-a"></div></div>
            </div>
            <div class="sim-lane">
              <div class="sim-lane-head mono">
                <strong>Petición 2 · Socio B</strong>
                <span class="sim-lane-state" id="sim-state-b">IDLE</span>
              </div>
              <div class="sim-bar-track"><div class="sim-bar-fill" id="sim-bar-b"></div></div>
            </div>
          </div>

          <div class="sim-log mono" id="sim-log" aria-live="polite">
            <div class="term-muted">[+000ms] Listo. Pulsa "Simular 2 socios a la vez" para lanzar peticiones paralelas.</div>
          </div>
        </div>
      </div>
    `;
  }

  function resetConcurrencySimulator() {
    clearSimTimers();
    const pill = $("#sim-counter-pill");
    const countVal = $("#sim-count-value");
    const verdict = $("#sim-verdict");
    const stateA = $("#sim-state-a");
    const stateB = $("#sim-state-b");
    const barA = $("#sim-bar-a");
    const barB = $("#sim-bar-b");
    const log = $("#sim-log");
    if (!pill) return;

    pill.className = "sim-counter-pill mono";
    countVal.textContent = "499 / 500";
    verdict.textContent = "1 LIBRE";

    [stateA, stateB].forEach((el) => {
      if (el) {
        el.className = "sim-lane-state";
        el.textContent = "IDLE";
      }
    });
    [barA, barB].forEach((el) => {
      if (el) {
        el.className = "sim-bar-fill";
        el.style.width = "0%";
      }
    });
    if (log) {
      log.innerHTML = `<div class="term-muted">[+000ms] Modo: ${simMode === "lock" ? "SELECT ... FOR UPDATE" : "Sin bloqueo"}. Listo para simular.</div>`;
    }
  }

  function appendSimBoxLog(sel, text, cls = "term-muted") {
    const log = $(sel);
    if (!log) return;
    const row = document.createElement("div");
    row.className = cls;
    row.textContent = text;
    log.appendChild(row);
  }

  function appendSimLog(text, cls = "term-muted") {
    appendSimBoxLog("#sim-log", text, cls);
  }

  function runConcurrencySimulation() {
    if (simRunning) return;
    resetConcurrencySimulator();
    simRunning = true;

    const pill = $("#sim-counter-pill");
    const countVal = $("#sim-count-value");
    const verdict = $("#sim-verdict");
    const stateA = $("#sim-state-a");
    const stateB = $("#sim-state-b");
    const barA = $("#sim-bar-a");
    const barB = $("#sim-bar-b");
    const log = $("#sim-log");
    if (!log) return;
    log.innerHTML = "";

    if (simMode === "race") {
      appendSimLog("[+000ms] Socio A y Socio B lanzan POST /confirmar simultáneamente");
      simTimers.push(setTimeout(() => {
        stateA.textContent = "READ 499/500";
        stateB.textContent = "READ 499/500";
        barA.style.width = "48%";
        barB.style.width = "48%";
        appendSimLog("[+014ms] Ambos leen COUNT = 499 (< 500) sin bloqueo de fila");
      }, 90));

      simTimers.push(setTimeout(() => {
        stateA.className = "sim-lane-state err";
        stateA.textContent = "INSERT 201";
        barA.className = "sim-bar-fill is-err";
        barA.style.width = "100%";
        countVal.textContent = "500 / 500";
        appendSimLog("[+048ms] Socio A inserta asistencia -> ocupadas = 500", "term-ok");
      }, 360));

      simTimers.push(setTimeout(() => {
        stateB.className = "sim-lane-state err";
        stateB.textContent = "OVERSELL 201";
        barB.className = "sim-bar-fill is-err";
        barB.style.width = "100%";
        pill.className = "sim-counter-pill mono is-oversell";
        countVal.textContent = "501 / 500";
        verdict.textContent = "SOBREVENTA";
        appendSimLog("[+061ms] ERROR: Socio B también inserta -> 501 / 500 plazas (SOBREVENTA)", "term-err");
        simRunning = false;
      }, 640));
    } else {
      appendSimLog("[+000ms] Socio A y Socio B inician transacción PostgreSQL");
      simTimers.push(setTimeout(() => {
        stateA.className = "sim-lane-state ok";
        stateA.textContent = "LOCK ACQUIRED";
        barA.className = "sim-bar-fill is-ok";
        barA.style.width = "55%";

        stateB.className = "sim-lane-state wait";
        stateB.textContent = "WAITING LOCK";
        barB.className = "sim-bar-fill is-wait";
        barB.style.width = "35%";
        appendSimLog("[+012ms] Socio A adquiere FOR UPDATE · Socio B en cola (WAITING LOCK)");
      }, 90));

      simTimers.push(setTimeout(() => {
        stateA.textContent = "COMMIT 201";
        barA.style.width = "100%";
        countVal.textContent = "500 / 500";
        verdict.textContent = "COMPLETO";
        appendSimLog("[+240ms] Socio A confirma plaza (500/500) y ejecuta COMMIT", "term-ok");
      }, 380));

      simTimers.push(setTimeout(() => {
        stateB.className = "sim-lane-state err";
        stateB.textContent = "409 CONFLICT";
        barB.className = "sim-bar-fill is-err";
        barB.style.width = "100%";
        pill.className = "sim-counter-pill mono is-safe";
        countVal.textContent = "500 / 500";
        verdict.textContent = "INTEGRIDAD OK";
        appendSimLog("[+540ms] Socio B desbloquea, lee 500/500 y recibe 409 Conflict (Aforo completo)", "term-cmd");
        simRunning = false;
      }, 830));
    }
  }

  /* Simulador de detección en vivo · VintedRadar (#ecommerce-case -> vinted) */
  const VINTED_SCAN_CASES = [
    {
      id: "deal",
      item: "Sudadera Scuffers Heavyweight · Talla M",
      http: "200 OK (41 ms) · /catalog?brand=scuffers",
      detectedPrice: "28,00 EUR",
      avgPrice: "56,00 EUR",
      margin: "+28,00 EUR (-50%)",
      scamSummary: "OK · 4.9/5 (23 val.) · foto real",
      verdict: "ALERTA TELEGRAM + PWA",
      pillClass: "is-safe",
      stageEndClass: "is-done",
      logClass: "term-ok"
    },
    {
      id: "market",
      item: "Hoodie Cold Culture Logo · Talla L",
      http: "200 OK (38 ms) · /catalog?brand=cold-culture",
      detectedPrice: "54,00 EUR",
      avgPrice: "57,50 EUR",
      margin: "+3,50 EUR (-6%)",
      scamSummary: "OK · Cuenta verificada (14 val.)",
      verdict: "DESCARTADA",
      pillClass: "is-muted",
      stageEndClass: "is-muted",
      logClass: "term-muted"
    },
    {
      id: "scam",
      item: "Chaqueta Nude Project Varsity · Talla M",
      http: "200 OK (44 ms) · /catalog?brand=nude-project",
      detectedPrice: "19,00 EUR",
      avgPrice: "112,00 EUR",
      margin: "Bloqueado (riesgo 94%)",
      scamSummary: "BLOCK · 0 val. · cuenta reciente (-83%)",
      verdict: "BLOQUEADA ANTI-SCAM",
      pillClass: "is-oversell",
      stageEndClass: "is-warn",
      logClass: "term-err"
    }
  ];
  let vintedScanIdx = 0;

  function buildVintedSimulatorHtml() {
    return `
      <div class="sim-box" id="vinted-sim">
        <div class="sim-header">
          <div class="sim-title-group">
            <h4>Simulador en vivo · Escáner Closet Sniper</h4>
            <span class="mono">Secuencia: Oportunidad real -> Precio mercado -> Cuenta sospechosa (Anti-Scam)</span>
          </div>
          <div class="sim-counter-pill mono" id="vinted-verdict-pill">
            <span>ESTADO:</span>
            <span id="vinted-verdict-text">STANDBY</span>
          </div>
        </div>

        <div class="sim-controls">
          <span class="sim-lane-state mono" id="vinted-case-tag">CASO 0 / 3 · Listo para escanear</span>
          <div class="sim-action-btns">
            <button type="button" class="btn btn-primary btn-sm" id="vinted-scan-btn">Simular escaneo de prenda</button>
            <button type="button" class="btn btn-secondary btn-sm" id="vinted-reset-btn">Reiniciar</button>
          </div>
        </div>

        <div class="vinted-pipeline mono">
          <div class="vinted-stage" id="vs-http">
            <span>01 · HTTP/2</span>
            <strong id="vs-http-val">En espera</strong>
          </div>
          <div class="vinted-stage" id="vs-avg">
            <span>02 · Media móvil</span>
            <strong id="vs-avg-val">En espera</strong>
          </div>
          <div class="vinted-stage" id="vs-scam">
            <span>03 · Filtro Anti-Scam</span>
            <strong id="vs-scam-val">En espera</strong>
          </div>
          <div class="vinted-stage" id="vs-verdict">
            <span>04 · Veredicto</span>
            <strong id="vs-verdict-val">En espera</strong>
          </div>
        </div>

        <div class="vinted-metrics mono">
          <div class="vinted-metric">
            <span>PRECIO DETECTADO</span>
            <strong id="vm-price">--</strong>
          </div>
          <div class="vinted-metric">
            <span>MEDIA MÓVIL (SQLITE WAL)</span>
            <strong id="vm-avg">--</strong>
          </div>
          <div class="vinted-metric">
            <span>MARGEN ESTIMADO</span>
            <strong id="vm-margin">--</strong>
          </div>
        </div>

        <div class="sim-log mono" id="vinted-log" aria-live="polite">
          <div class="term-muted">[SCAN] Pulsa "Simular escaneo de prenda" para evaluar secuencialmente los 3 casos de mercado.</div>
        </div>
      </div>
    `;
  }

  function resetVintedSimulator(resetSeq = true) {
    clearSimTimers();
    if (resetSeq) vintedScanIdx = 0;

    const pill = $("#vinted-verdict-pill");
    const vText = $("#vinted-verdict-text");
    const tag = $("#vinted-case-tag");
    const log = $("#vinted-log");
    if (!pill) return;

    pill.className = "sim-counter-pill mono";
    if (vText) vText.textContent = "STANDBY";
    if (tag) tag.textContent = `CASO ${vintedScanIdx} / ${VINTED_SCAN_CASES.length} · Listo para escanear`;

    ["#vs-http", "#vs-avg", "#vs-scam", "#vs-verdict"].forEach((id) => {
      const stage = $(id);
      if (stage) {
        stage.className = "vinted-stage";
        const strong = $("strong", stage);
        if (strong) strong.textContent = "En espera";
      }
    });
    ["#vm-price", "#vm-avg", "#vm-margin"].forEach((id) => {
      const el = $(id);
      if (el) el.textContent = "--";
    });
    if (log) {
      log.innerHTML = `<div class="term-muted">[SCAN] Pulsa "Simular escaneo de prenda" para evaluar secuencialmente los 3 casos de mercado.</div>`;
    }
  }

  function runVintedScan() {
    if (simRunning) return;
    const scenario = VINTED_SCAN_CASES[vintedScanIdx];
    const stepNum = vintedScanIdx + 1;
    vintedScanIdx = (vintedScanIdx + 1) % VINTED_SCAN_CASES.length;

    resetVintedSimulator(false);
    simRunning = true;

    const pill = $("#vinted-verdict-pill");
    const vText = $("#vinted-verdict-text");
    const tag = $("#vinted-case-tag");
    const log = $("#vinted-log");
    if (!log) {
      simRunning = false;
      return;
    }

    log.innerHTML = "";
    if (tag) tag.textContent = `CASO ${stepNum} / ${VINTED_SCAN_CASES.length} · ${scenario.item}`;

    const fast = prefersReducedMotion();
    const wait = (ms, fn) => {
      if (fast) fn();
      else simTimers.push(setTimeout(fn, ms));
    };

    const setStage = (sel, cls, label) => {
      const el = $(sel);
      if (!el) return;
      el.className = `vinted-stage ${cls}`;
      const strong = $("strong", el);
      if (strong) strong.textContent = label;
    };

    appendSimBoxLog("#vinted-log", `[CASE ${stepNum}/3] Prenda detectada: ${scenario.item}`, "term-cmd");

    wait(60, () => {
      setStage("#vs-http", "is-active", scenario.http);
      appendSimBoxLog("#vinted-log", `[HTTP/2] ${scenario.http}`);
    });

    wait(190, () => {
      setStage("#vs-http", "is-done", "Selectolax OK");
      setStage("#vs-avg", "is-active", `${scenario.detectedPrice} vs ${scenario.avgPrice}`);
      const pEl = $("#vm-price");
      const aEl = $("#vm-avg");
      const mEl = $("#vm-margin");
      if (pEl) pEl.textContent = scenario.detectedPrice;
      if (aEl) aEl.textContent = scenario.avgPrice;
      if (mEl) mEl.textContent = scenario.margin;
      appendSimBoxLog(
        "#vinted-log",
        `[MEDIA] Detectado ${scenario.detectedPrice} | Media ${scenario.avgPrice} | Margen ${scenario.margin}`
      );
    });

    wait(320, () => {
      setStage("#vs-avg", "is-done", scenario.margin);
      setStage("#vs-scam", scenario.id === "scam" ? "is-warn" : "is-active", scenario.scamSummary);
      appendSimBoxLog("#vinted-log", `[ANTI-SCAM] ${scenario.scamSummary}`, scenario.id === "scam" ? "term-err" : "term-muted");
    });

    wait(450, () => {
      setStage("#vs-scam", scenario.id === "scam" ? "is-warn" : "is-done", scenario.id === "scam" ? "Bloqueado" : "Verificado OK");
      setStage("#vs-verdict", scenario.stageEndClass, scenario.verdict);
      if (pill) pill.className = `sim-counter-pill mono ${scenario.pillClass}`;
      if (vText) vText.textContent = scenario.verdict;
      appendSimBoxLog("#vinted-log", `[VEREDICTO] -> ${scenario.verdict}`, scenario.logClass);
      simRunning = false;
    });
  }

  function renderCaseStudy(key) {
    clearSimTimers();
    const container = $("#case-content");
    const data = CASE_STUDIES[key];
    if (!container || !data) return;

    const jumpBtn =
      key === "pozuelo"
        ? `<a href="#concurrency-sim" class="btn btn-secondary btn-sm">Ir al simulador en vivo</a>`
        : key === "vinted"
          ? `<a href="#vinted-sim" class="btn btn-secondary btn-sm">Ir al escáner en vivo</a>`
          : "";

    const simHtml =
      key === "pozuelo"
        ? buildConcurrencySimulatorHtml()
        : key === "vinted"
          ? buildVintedSimulatorHtml()
          : "";

    container.innerHTML = `
      <div>
        <div class="case-kicker mono">${data.kicker}</div>
        <h3>${data.title}</h3>
        <ul class="case-list">
          ${data.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
        ${jumpBtn}
      </div>
      <div class="code-panel">
        <div class="code-panel-bar mono">
          <span>${data.filename}</span>
          <span>${data.lang}</span>
        </div>
        <pre><code>${escapeHtml(data.code)}</code></pre>
      </div>
      ${simHtml}
    `;
  }

  /* Mini Pull Request interactiva · #metodologia (review) */
  let workflowTimers = [];

  function clearWorkflowTimers() {
    workflowTimers.forEach((t) => clearTimeout(t));
    workflowTimers = [];
  }

  const PR_DIFF_LINES = [
    { num: "01", sign: " ", kind: "ctx", code: "package com.sescam.informes.dicom.service;" },
    { num: "02", sign: "+", kind: "add", code: "import com.sescam.common.dto.InformeDicomDTO;" },
    {
      num: "03",
      sign: "+",
      kind: "add",
      buggy: true,
      codeBefore: "import com.sescam.citas.persistence.CitaDAO;",
      codeAfter: "import com.sescam.common.interfaces.ICitasPort;"
    },
    { num: "04", sign: "-", kind: "del", code: "// Pendiente: verificar cita previa antes de emitir DICOM" },
    { num: "05", sign: "+", kind: "add", code: "public InformeDicomDTO emitirDicom(Long citaId) {" },
    { num: "06", sign: "+", kind: "add", code: "  return dicomBuilder.emitirSiProcede(citaId);" }
  ];

  let prState = { revealed: false, fixed: false, wrongLine: "" };

  function buildPrReviewHtml() {
    const statusText = prState.fixed ? "Approved · Ready to merge" : "Changes requested";
    const statusCls = prState.fixed ? "is-approved" : "is-changes";

    const linesHtml = PR_DIFF_LINES.map((line) => {
      const codeStr = line.buggy && prState.fixed ? line.codeAfter : line.codeBefore || line.code;
      const clsList = ["pr-diff-line"];
      if (line.kind === "add") clsList.push("is-add");
      if (line.kind === "del") clsList.push("is-del");
      if (line.buggy && prState.revealed && !prState.fixed) clsList.push("is-flagged");
      if (line.buggy && prState.fixed) clsList.push("is-fixed");

      return `
        <button type="button" class="${clsList.join(" ")}" data-pr-line="${line.num}" aria-label="Línea ${line.num}: ${escapeHtml(codeStr)}">
          <span class="pr-lnum">${line.num}</span>
          <span class="pr-sign">${line.sign}</span>
          <code>${escapeHtml(codeStr)}</code>
        </button>
      `;
    }).join("");

    const hintHtml =
      prState.wrongLine && !prState.revealed
        ? `<div class="pr-hint-msg mono">La línea ${prState.wrongLine} cumple RNF-09. Busca la importación directa de una clase concreta de otro módulo (DAO de persistencia).</div>`
        : "";

    const threadHtml = prState.revealed
      ? `
        <div class="pr-review-thread ${prState.fixed ? "is-approved" : ""}" id="pr-review-thread">
          <div class="pr-review-meta mono">
            <strong>@jorgeeprado · Project Manager &amp; Revisor</strong>
            <span>Regla RNF-09 · Desacoplamiento</span>
          </div>
          <p>${
            prState.fixed
              ? "Desacoplamiento corregido: el módulo de informes consume ahora <code>ICitasPort</code> desde <code>modulo-common-interfaces</code>, permitiendo compilar en paralelo y aislar tests con Mockito."
              : "Bloqueo RNF-09: estás importando <code>com.sescam.citas.persistence.CitaDAO</code> directamente entre módulos. Reemplázalo por la interfaz común <code>ICitasPort</code> de <code>modulo-common-interfaces</code>."
          }</p>
          <div class="pr-review-actions">
            ${
              prState.fixed
                ? ""
                : `<button type="button" class="btn btn-primary btn-sm" id="pr-apply-fix-btn">Aplicar fix y aprobar PR</button>`
            }
            <button type="button" class="btn btn-secondary btn-sm" id="pr-reset-btn">Reiniciar PR</button>
          </div>
        </div>
      `
      : "";

    return `
      <div class="pr-diff-card" id="pr-review-widget">
        <div class="pr-diff-head">
          <div class="pr-diff-title mono">
            <span>PR #58 · modulo-realizacion-informes-dicom</span>
          </div>
          <span class="pr-status-pill mono ${statusCls}" id="pr-status-pill">${statusText}</span>
        </div>

        <div class="pr-diff-subbar">
          <span>Haz clic en la línea que viola <code>RNF-09</code> o inspecciona la revisión:</span>
          <button type="button" class="btn btn-secondary btn-xs mono" id="pr-reveal-btn" ${prState.revealed ? "disabled" : ""}>
            ${prState.revealed ? "Revisión visible" : "Ver revisión de Jorge"}
          </button>
        </div>

        <div class="pr-diff-body" role="group" aria-label="Diff de PR #58">
          ${linesHtml}
        </div>
        ${hintHtml}
        ${threadHtml}
      </div>
    `;
  }

  function renderWorkflow(key) {
    clearWorkflowTimers();
    const panel = $("#workflow-panel");
    const data = WORKFLOW_PILLARS[key];
    if (!panel || !data) return;

    const extraHtml = key === "review" ? buildPrReviewHtml() : "";

    panel.innerHTML = `
      <h3>${data.title}</h3>
      <p>${data.description}</p>
      <ul class="workflow-checklist">
        ${data.checks.map((c) => `<li>${ICON_CHECK}<span>${c}</span></li>`).join("")}
      </ul>
      ${extraHtml}
    `;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /* --------------------------------------------------------------------------
     5. Micro-Retos Interactivos & Mini-Terminal Vitaminada
     -------------------------------------------------------------------------- */
  const solvedSet = new Set();
  const cmdHistory = [];
  let historyIdx = -1;

  const TERMINAL_COMMANDS = [
    "help",
    "whoami",
    "stack",
    "repos",
    "neofetch",
    "ping valdepenas",
    "ls",
    "open vinted",
    "open pozuelo",
    "open sescam",
    "open tysweb",
    "open qr",
    "open tpv",
    "open badminton",
    "theme",
    "cat sport",
    "blueprint",
    "unlock-all",
    "clear"
  ];

  const OPEN_ALIASES = {
    vinted: "vinted-radar",
    "vinted-radar": "vinted-radar",
    pozuelo: "bm-pozuelo",
    "bm-pozuelo": "bm-pozuelo",
    sescam: "sescam-iso2",
    iso2: "sescam-iso2",
    tysweb: "tysweb-2627",
    qr: "qr-streaming",
    tpv: "tpv-comida",
    ipo: "tpv-comida",
    badminton: "badminton-db",
    bd: "badminton-db"
  };

  function logTerminal(text, cls = "term-muted") {
    const out = $("#terminal-output");
    if (!out) return;
    const line = document.createElement("div");
    line.className = `term-line ${cls}`;
    line.textContent = text;
    out.appendChild(line);
    out.scrollTop = out.scrollHeight;
  }

  function renderChallenges() {
    const list = $("#challenges-list");
    if (!list) return;

    list.innerHTML = CHALLENGES.map((ch) => {
      const solved = solvedSet.has(ch.id);
      return `
        <article class="challenge-card card-surface ${solved ? "is-solved" : ""}" data-cid="${ch.id}">
          <div class="challenge-head mono">
            <span class="accent-text">${ch.tag}</span>
            <span class="status-badge ${solved ? "badge-done" : "badge-active"}">${solved ? "Resuelto" : "Pendiente"}</span>
          </div>
          <h3>${ch.question}</h3>
          <div class="challenge-options">
            ${ch.options
              .map(
                (opt, idx) => `
              <button type="button" class="option-btn mono" data-cid="${ch.id}" data-idx="${idx}" ${solved ? "disabled" : ""}>
                ${opt.label}
              </button>`
              )
              .join("")}
          </div>
        </article>
      `;
    }).join("");
  }

  function renderUnlockedCards() {
    const container = $("#unlocked-cards");
    const prog = $("#challenge-progress");
    if (prog) prog.textContent = `${solvedSet.size} / ${CHALLENGES.length} desbloqueados`;
    if (!container) return;

    container.innerHTML = CHALLENGES.map((ch, idx) => {
      const unlocked = solvedSet.has(ch.id);
      if (!unlocked) {
        return `
          <div class="unlocked-item locked">
            <strong class="mono">DATO_PERSONAL_0${idx + 1} [BLOQUEADO]</strong>
            <p>Supera el Reto 0${idx + 1} o ejecuta <code>unlock-all</code> para desbloquearlo.</p>
          </div>
        `;
      }
      return `
        <div class="unlocked-item">
          <strong>${ch.unlockTitle}</strong>
          <p>${ch.unlockText}</p>
        </div>
      `;
    }).join("");
  }

  function unlockAllChallenges() {
    CHALLENGES.forEach((c) => solvedSet.add(c.id));
    renderChallenges();
    renderUnlockedCards();
    logTerminal("[OK] Todos los datos personales desbloqueados.", "term-ok");
  }

  function handleTerminalCommand(raw) {
    const clean = raw.trim();
    const cmd = clean.toLowerCase();
    if (!cmd) return;

    cmdHistory.push(clean);
    historyIdx = cmdHistory.length;
    logTerminal(`jorge@uclm:~$ ${clean}`, "term-cmd");

    if (cmd.startsWith("open ")) {
      const targetKey = cmd.slice(5).trim();
      const projectId = OPEN_ALIASES[targetKey];
      if (projectId) {
        logTerminal(`[OPEN] Abriendo dossier técnico de '${projectId}'...`, "term-ok");
        openProjectModal(projectId, $("#terminal-input"));
      } else {
        logTerminal(`Proyecto '${targetKey}' no encontrado. Prueba: open vinted, open pozuelo, open sescam, open tysweb.`, "term-err");
      }
      return;
    }

    switch (cmd) {
      case "help":
        logTerminal("Comandos: whoami, stack, repos, neofetch, ping valdepenas, ls, open <proyecto>, theme, cat sport, blueprint, unlock-all, clear");
        break;
      case "whoami":
        logTerminal("Jorge Prado Novillo · Valdepeñas (CR) · 21 años · 4.º Ing. Informática ESI-UCLM (TI).");
        break;
      case "stack":
        logTerminal("Backend & BD: Java/Spring Boot, Python/FastAPI, TypeScript/Strapi, PostgreSQL, MySQL, SQLite, C#.");
        break;
      case "repos":
        logTerminal("Públicos: 2026-ISO2-3B2.02, TySWeb2627 | Privados: VINTED-BOT, web_BmPozuelo, qr-video-streaming.");
        break;
      case "neofetch":
        [
          "+---------------------------------------------+",
          "| JPN // jorge@esi-uclm                       |",
          "+---------------------------------------------+",
          "| Rol      : Backend · Bases de Datos · PM    |",
          "| Centro   : ESI - UCLM (Ciudad Real, 4.º TI) |",
          "| Origen   : Valdepeñas (Ciudad Real)         |",
          "| Core     : Java 17/21 · Python · TypeScript |",
          "| Datos    : PostgreSQL · MySQL · SQLite WAL  |",
          "| Beca     : Colaboración TIC UCLM (próxima)  |",
          "+---------------------------------------------+"
        ].forEach((line) => logTerminal(line, "term-ok"));
        break;
      case "ping valdepenas":
        logTerminal("PING valdepenas.ciudadreal (133.0 km) 56(84) bytes of data.");
        [11.4, 10.9, 11.2].forEach((ms, i) => {
          setTimeout(() => {
            logTerminal(`64 bytes from valdepenas.cr: icmp_seq=${i + 1} ttl=64 time=${ms} ms`, "term-ok");
            if (i === 2) {
              logTerminal("--- 3 packets transmitted, 3 received, 0% loss · Ciudad del vino y punto de partida ---");
            }
          }, (i + 1) * 180);
        });
        break;
      case "ls":
        logTerminal("Principales: [vinted] VintedRadar | [pozuelo] BM Pozuelo | [sescam] ISO II | [tysweb] TySWeb2627 | [qr] QR Video | [tpv] TPVComida | [bd] Bádminton");
        logTerminal("Secundarios: FantasyLiga (iso2025sql) | Árbol B3R (EDA) | Robot ECo | Prototipo CERCA");
        break;
      case "theme":
        $("#theme-toggle")?.click();
        logTerminal(`[THEME] Tema cambiado a: ${document.documentElement.getAttribute("data-theme").toUpperCase()}`, "term-ok");
        break;
      case "cat sport":
        logTerminal("Rutina deportiva: entrenamiento de fuerza, running, fútbol y pádel. Constancia física aplicada al código.");
        break;
      case "blueprint":
        setBlueprintMode(!isBlueprintOn());
        logTerminal(`[BLUEPRINT] Modo plano técnico: ${isBlueprintOn() ? "ON" : "OFF"}`, "term-ok");
        break;
      case "unlock-all":
        unlockAllChallenges();
        break;
      case "clear":
        $("#terminal-output").innerHTML = "";
        break;
      default:
        logTerminal(`Comando no reconocido: '${cmd}'. Escribe 'help' o pulsa Tab para autocompletar.`, "term-err");
    }
  }

  /* --------------------------------------------------------------------------
     6. Fondo Canvas Sutil + Interacciones de Puntero Fino
     -------------------------------------------------------------------------- */
  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = () =>
    window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  function initHeroCanvas() {
    const canvas = $("#hero-canvas");
    const heroSection = $(".hero-section");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = prefersReducedMotion();
    const finePointer = hasFinePointer();
    let width = 0;
    let height = 0;
    let nodes = [];
    let rafId = null;
    const pointer = { x: null, y: null, active: false };

    function resize() {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 700 ? 18 : 34;
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.4 + 1.1
      }));
    }

    if (finePointer && !reduceMotion && heroSection) {
      heroSection.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      });
      heroSection.addEventListener("mouseleave", () => {
        pointer.active = false;
      });
    }

    function drawFrame() {
      const styles = getComputedStyle(document.documentElement);
      const accentRgb = styles.getPropertyValue("--canvas-color").trim() || "239, 68, 68";
      const lineRgb = styles.getPropertyValue("--canvas-line").trim() || "244, 244, 245";

      ctx.clearRect(0, 0, width, height);

      // Subtle architectural grid lines
      const step = 64;
      ctx.strokeStyle = `rgba(${lineRgb}, 0.035)`;
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Nodes & short links
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!reduceMotion) {
          if (pointer.active && pointer.x !== null) {
            const pdx = n.x - pointer.x;
            const pdy = n.y - pointer.y;
            const pdist = Math.hypot(pdx, pdy);
            if (pdist > 1 && pdist < 140) {
              const force = (1 - pdist / 140) * 0.35;
              n.x += (pdx / pdist) * force;
              n.y += (pdy / pdist) * force;
            }
          }
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
          n.x = Math.max(0, Math.min(width, n.x));
          n.y = Math.max(0, Math.min(height, n.y));
        }

        ctx.fillStyle = `rgba(${accentRgb}, 0.42)`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();

        if (pointer.active && pointer.x !== null) {
          const cd = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (cd < 155) {
            const alpha = (1 - cd / 155) * 0.28;
            ctx.strokeStyle = `rgba(${accentRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            const alpha = (1 - dist / 130) * 0.14;
            ctx.strokeStyle = `rgba(${lineRgb}, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.stroke();
          }
        }
      }

      if (!reduceMotion && !document.hidden) {
        rafId = requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame();

    window.addEventListener("resize", () => {
      resize();
      if (reduceMotion) drawFrame();
    });

    document.addEventListener("visibilitychange", () => {
      if (!reduceMotion) {
        if (document.hidden && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          rafId = requestAnimationFrame(drawFrame);
        }
      }
    });
  }

  function initPointerEffects() {
    if (!hasFinePointer() || prefersReducedMotion()) return;

    // Spotlight radial on cards
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const card = e.target.closest(".project-card, .pillar-card, .hackathon-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
      card.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
    });

    // Subtle 3D tilt (max 5deg) on portrait card
    const portrait = $(".portrait-card");
    if (portrait) {
      portrait.addEventListener("mousemove", (e) => {
        const rect = portrait.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        const rotY = (px * 10).toFixed(2);
        const rotX = (-py * 10).toFixed(2);
        portrait.style.transform = `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
      });
      portrait.addEventListener("mouseleave", () => {
        portrait.style.transform = "";
      });
    }
  }

  /* --------------------------------------------------------------------------
     7. Scroll Progress, ScrollSpy, Contadores, Paleta Ctrl+K & Reveal
     -------------------------------------------------------------------------- */
  function assignStaggerIndices() {
    [".about-pillars .pillar-card", ".timeline-list .timeline-item", ".hackathon-stack .hackathon-card"].forEach((sel) => {
      $$(sel).forEach((el, idx) => {
        el.style.setProperty("--stagger-index", String(idx));
      });
    });
  }

  function initScrollProgress() {
    const bar = $("#scroll-progress");
    if (!bar) return;
    let ticking = false;

    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.setProperty("--scroll-progress", progress.toFixed(4));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
  }

  function initScrollSpy() {
    const links = $$(".main-nav .nav-link");
    const sections = links
      .map((a) => {
        const id = a.getAttribute("href")?.slice(1);
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    if (!links.length || !sections.length) return;

    const setActive = (id) => {
      links.forEach((a) => {
        const match = a.getAttribute("href") === `#${id}`;
        a.classList.toggle("active", match);
      });
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(entry.target.id);
          });
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 }
      );
      sections.forEach((sec) => obs.observe(sec));
    }
  }

  function initTelemetryCounters() {
    const grid = $(".telemetry-grid");
    const nums = $$(".count-num");
    if (!grid || !nums.length) return;

    const formatVal = (val, fmt) =>
      fmt === "thousands"
        ? Math.round(val).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
        : String(Math.round(val));

    let started = false;
    const runCounters = () => {
      if (started) return;
      started = true;
      if (prefersReducedMotion()) {
        nums.forEach((el) => {
          el.textContent = formatVal(Number(el.dataset.target || 0), el.dataset.format);
        });
        return;
      }

      const duration = 950;
      const start = performance.now();
      const step = (now) => {
        const t = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        nums.forEach((el) => {
          const target = Number(el.dataset.target || 0);
          el.textContent = formatVal(target * eased, el.dataset.format);
        });
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            runCounters();
            obs.disconnect();
          }
        },
        { threshold: 0.1 }
      );
      obs.observe(grid);
    } else {
      runCounters();
    }
  }

  function initScrollReveal() {
    if (!("IntersectionObserver" in window)) return;
    assignStaggerIndices();

    const revealEls = $$(".reveal");
    const vh = window.innerHeight || 900;

    // Mark elements already inside or above initial viewport BEFORE enabling hidden state
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < vh + 40) {
        el.classList.add("is-visible");
      }
    });

    document.documentElement.classList.add("js-animate");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "80px 0px 80px 0px" }
    );

    revealEls.forEach((el) => {
      if (!el.classList.contains("is-visible")) observer.observe(el);
    });

    // Safety fallback on scroll + print so nothing ever stays hidden
    const revealVisibleFallback = () => {
      const curVh = window.innerHeight || 900;
      revealEls.forEach((el) => {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < curVh + 60) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      });
    };
    window.addEventListener("scroll", revealVisibleFallback, { passive: true });
    window.addEventListener("beforeprint", () => {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    });
  }

  /* Command Palette (Ctrl + K / Cmd + K) */
  function initCommandPalette() {
    const palette = $("#cmd-palette");
    const input = $("#cmd-input");
    const list = $("#cmd-list");
    const openBtn = $("#cmd-palette-btn");
    const closeBtn = $("#cmd-close");
    const kbdEl = $("#cmd-kbd");
    if (!palette || !input || !list) return;

    const isMac = /mac/i.test(navigator.platform || navigator.userAgent);
    if (kbdEl) kbdEl.textContent = isMac ? "Cmd K" : "Ctrl K";

    const commands = [
      { group: "SECCIONES", label: "Sobre mí", meta: "#sobre-mi", run: () => jumpTo("#sobre-mi") },
      { group: "SECCIONES", label: "Proyectos seleccionados", meta: "#proyectos", run: () => jumpTo("#proyectos") },
      { group: "SECCIONES", label: "Caso E-Commerce & Simulador", meta: "#ecommerce-case", run: () => jumpTo("#ecommerce-case") },
      { group: "SECCIONES", label: "Cómo trabajo (PM & Review)", meta: "#metodologia", run: () => jumpTo("#metodologia") },
      { group: "SECCIONES", label: "Trayectoria y Hackathons", meta: "#trayectoria", run: () => jumpTo("#trayectoria") },
      { group: "SECCIONES", label: "Stack y Fundamentos", meta: "#stack", run: () => jumpTo("#stack") },
      { group: "SECCIONES", label: "Mini-Terminal y Micro-Retos", meta: "#retos", run: () => jumpTo("#retos") },
      { group: "SECCIONES", label: "Contacto directo", meta: "#contacto", run: () => jumpTo("#contacto") },
      ...FEATURED_PROJECTS.map((p) => ({
        group: "PROYECTOS",
        label: p.title,
        meta: p.status,
        run: () => openProjectModal(p.id, openBtn)
      })),
      {
        group: "ACCIONES",
        label: "Cambiar tema oscuro / claro",
        meta: "Tema",
        run: () => $("#theme-toggle")?.click()
      },
      {
        group: "ACCIONES",
        label: "Alternar modo Blueprint (Plano de ingeniería)",
        meta: () => (isBlueprintOn() ? "ON" : "OFF"),
        run: () => setBlueprintMode(!isBlueprintOn())
      },
      {
        group: "ACCIONES",
        label: "Copiar correo UCLM (Jorge.Prado@alu.uclm.es)",
        meta: "Copiar",
        run: () => copyText("Jorge.Prado@alu.uclm.es")
      },
      {
        group: "ACCIONES",
        label: "Descargar CV (PDF)",
        meta: "PDF",
        run: () => {
          const link = document.createElement("a");
          link.href = "./assets/CV_Jorge_Prado_Novillo.pdf";
          link.download = "CV_Jorge_Prado_Novillo.pdf";
          link.click();
        }
      }
    ];

    let filtered = commands;
    let selectedIdx = 0;
    let prevFocus = null;

    function jumpTo(hash) {
      const target = $(hash);
      if (target) target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }

    function renderList() {
      const q = input.value.trim().toLowerCase();
      const resolveMeta = (m) => (typeof m === "function" ? m() : m);
      filtered = commands.filter(
        (c) =>
          !q ||
          c.label.toLowerCase().includes(q) ||
          c.group.toLowerCase().includes(q) ||
          resolveMeta(c.meta).toLowerCase().includes(q)
      );
      selectedIdx = Math.max(0, Math.min(selectedIdx, filtered.length - 1));

      if (!filtered.length) {
        list.innerHTML = `<div class="cmd-empty">Sin coincidencias para "${escapeHtml(q)}".</div>`;
        return;
      }

      let lastGroup = "";
      list.innerHTML = filtered
        .map((c, idx) => {
          const groupHtml =
            c.group !== lastGroup
              ? `<div class="cmd-group-label mono">${c.group}</div>`
              : "";
          lastGroup = c.group;
          return `${groupHtml}<button type="button" class="cmd-item ${idx === selectedIdx ? "is-selected" : ""}" role="option" aria-selected="${idx === selectedIdx}" data-cidx="${idx}"><strong>${c.label}</strong><span class="cmd-item-meta mono">${resolveMeta(c.meta)}</span></button>`;
        })
        .join("");
    }

    function openPalette() {
      prevFocus = document.activeElement;
      input.value = "";
      selectedIdx = 0;
      renderList();
      palette.hidden = false;
      document.body.style.overflow = "hidden";
      input.focus();
    }

    function closePalette() {
      if (palette.hidden) return;
      palette.hidden = true;
      if (!modal || modal.hidden) document.body.style.overflow = "";
      if (prevFocus && typeof prevFocus.focus === "function") prevFocus.focus();
    }

    function executeSelected() {
      const cmd = filtered[selectedIdx];
      if (!cmd) return;
      closePalette();
      cmd.run();
    }

    openBtn?.addEventListener("click", openPalette);
    closeBtn?.addEventListener("click", closePalette);
    palette.addEventListener("click", (e) => {
      if (e.target === palette) closePalette();
    });

    input.addEventListener("input", () => {
      selectedIdx = 0;
      renderList();
    });

    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (filtered.length) {
          selectedIdx = (selectedIdx + 1) % filtered.length;
          renderList();
          $(".cmd-item.is-selected", list)?.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (filtered.length) {
          selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
          renderList();
          $(".cmd-item.is-selected", list)?.scrollIntoView({ block: "nearest" });
        }
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeSelected();
      }
    });

    list.addEventListener("click", (e) => {
      const item = e.target.closest(".cmd-item");
      if (!item) return;
      selectedIdx = Number(item.dataset.cidx);
      executeSelected();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (palette.hidden) openPalette();
        else closePalette();
      } else if (e.key === "Escape") {
        if (!palette.hidden) {
          closePalette();
        } else {
          closeProjectModal();
        }
      }
    });
  }

  function copyText(val) {
    if (navigator.clipboard && val) {
      navigator.clipboard.writeText(val).then(() => showToast(`Copiado: ${val}`));
    } else if (val) {
      showToast(val);
    }
  }

  function initEvents() {
    // Filter buttons with stagger entrance
    $$(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".filter-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");
        renderFeaturedProjects(btn.dataset.filter || "all", true);
        $$(".project-card", $("#featured-projects-grid")).forEach((c) => c.classList.add("is-visible"));
      });
    });

    // Global delegated clicks (modal, copy, concurrency simulator)
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(".open-dossier");
      if (trigger) {
        openProjectModal(trigger.dataset.id, trigger);
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        copyText(copyBtn.dataset.copy);
        return;
      }

      const modeBtn = e.target.closest("[data-sim-mode]");
      if (modeBtn) {
        simMode = modeBtn.dataset.simMode;
        $$("[data-sim-mode]").forEach((b) => b.classList.toggle("active", b === modeBtn));
        resetConcurrencySimulator();
        return;
      }

      if (e.target.closest("#sim-run-btn")) {
        runConcurrencySimulation();
        return;
      }

      if (e.target.closest("#sim-reset-btn")) {
        resetConcurrencySimulator();
        return;
      }

      if (e.target.closest("#vinted-scan-btn")) {
        runVintedScan();
        return;
      }

      if (e.target.closest("#vinted-reset-btn")) {
        resetVintedSimulator(true);
        return;
      }

      const prLineBtn = e.target.closest("[data-pr-line]");
      if (prLineBtn) {
        if (prState.fixed) return;
        const lineNum = prLineBtn.dataset.prLine;
        const def = PR_DIFF_LINES.find((l) => l.num === lineNum);
        if (def?.buggy) {
          prState.revealed = true;
          prState.wrongLine = "";
        } else {
          prState.wrongLine = lineNum || "";
        }
        renderWorkflow("review");
        return;
      }

      if (e.target.closest("#pr-reveal-btn")) {
        prState.revealed = true;
        prState.wrongLine = "";
        renderWorkflow("review");
        return;
      }

      if (e.target.closest("#pr-apply-fix-btn")) {
        prState.revealed = true;
        prState.fixed = true;
        prState.wrongLine = "";
        renderWorkflow("review");
        showToast("PR #58 aprobada: RNF-09 resuelta con ICitasPort");
        return;
      }

      if (e.target.closest("#pr-reset-btn")) {
        prState = { revealed: false, fixed: false, wrongLine: "" };
        renderWorkflow("review");
        return;
      }

      if (e.target.closest("#blueprint-footer-btn")) {
        setBlueprintMode(!isBlueprintOn());
      }
    });

    // Modal controls
    $("#modal-close")?.addEventListener("click", closeProjectModal);
    modal?.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });

    $$(".modal-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        activeModalTab = tab.dataset.mtab;
        $$(".modal-tab").forEach((t) => {
          const isAct = t === tab;
          t.classList.toggle("active", isAct);
          t.setAttribute("aria-selected", String(isAct));
        });
        renderModalBody();
      });
    });

    // Case study tabs
    $$(".case-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".case-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderCaseStudy(tab.dataset.case);
      });
    });

    // Workflow tabs
    $$(".workflow-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".workflow-tab").forEach((t) => {
          t.classList.remove("active");
          t.setAttribute("aria-selected", "false");
        });
        tab.classList.add("active");
        tab.setAttribute("aria-selected", "true");
        renderWorkflow(tab.dataset.workflow);
      });
    });

    // Challenges
    $("#challenges-list")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".option-btn");
      if (!btn || btn.disabled) return;
      const cid = btn.dataset.cid;
      const idx = Number(btn.dataset.idx);
      const challenge = CHALLENGES.find((c) => c.id === cid);
      if (!challenge) return;

      const opt = challenge.options[idx];
      if (opt.ok) {
        solvedSet.add(cid);
        btn.classList.add("correct");
        logTerminal(`[PASS] ${challenge.id.toUpperCase()}: desbloqueado "${challenge.unlockTitle}"`, "term-ok");
        setTimeout(() => {
          renderChallenges();
          renderUnlockedCards();
        }, 280);
      } else {
        btn.classList.add("wrong");
        logTerminal(`[FAIL] ${challenge.id.toUpperCase()}: revisa la pista técnica e inténtalo de nuevo.`, "term-err");
      }
    });

    $("#unlock-all-btn")?.addEventListener("click", unlockAllChallenges);

    // Quick command chips in terminal
    $(".terminal-quick-cmds")?.addEventListener("click", (e) => {
      const btn = e.target.closest(".quick-cmd-btn");
      if (!btn) return;
      handleTerminalCommand(btn.dataset.cmd || "");
    });

    // Terminal input: submit, ArrowUp/ArrowDown history, Tab autocomplete
    const termInput = $("#terminal-input");
    $("#terminal-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!termInput) return;
      handleTerminalCommand(termInput.value);
      termInput.value = "";
    });

    termInput?.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp") {
        e.preventDefault();
        if (cmdHistory.length && historyIdx > 0) {
          historyIdx -= 1;
          termInput.value = cmdHistory[historyIdx];
        }
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (historyIdx < cmdHistory.length - 1) {
          historyIdx += 1;
          termInput.value = cmdHistory[historyIdx];
        } else {
          historyIdx = cmdHistory.length;
          termInput.value = "";
        }
      } else if (e.key === "Tab") {
        e.preventDefault();
        const val = termInput.value.trim().toLowerCase();
        if (!val) return;
        const matches = TERMINAL_COMMANDS.filter((c) => c.startsWith(val));
        if (matches.length === 1) {
          termInput.value = matches[0];
        } else if (matches.length > 1) {
          logTerminal(`[TAB] ${matches.join("  ")}`, "term-muted");
        }
      }
    });

    // Mobile drawer
    const menuBtn = $("#mobile-menu-btn");
    const drawer = $("#mobile-drawer");
    if (menuBtn && drawer) {
      menuBtn.addEventListener("click", () => {
        const isOpen = !drawer.hidden;
        drawer.hidden = isOpen;
        menuBtn.setAttribute("aria-expanded", String(!isOpen));
      });
      $$(".mobile-link", drawer).forEach((link) => {
        link.addEventListener("click", () => {
          drawer.hidden = true;
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }
  }

  /* --------------------------------------------------------------------------
     8. Arranque
     -------------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    setBlueprintMode(false, false);
    initMadridClock();
    renderFeaturedProjects("all", false);
    renderSecondaryProjects();
    renderCaseStudy("pozuelo");
    renderWorkflow("pud");
    renderChallenges();
    renderUnlockedCards();
    initEvents();
    initCommandPalette();
    initScrollProgress();
    initScrollSpy();
    initTelemetryCounters();
    initScrollReveal();
    initHeroCanvas();
    initPointerEffects();
  });
})();
