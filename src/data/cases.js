// Case studies. Every text is [Spanish, English].
export const CASES = {
  meduco: {
    name: "Meduco",
    role: ["Product Owner y Technical Lead", "Product Owner &amp; Technical Lead"],
    when: "Dic 2025 - Present",
    summary: [
      "Plataforma EdTech para profesionales médicos: sitio público, academia LMS y portal admin, construidos desde cero.",
      "EdTech platform for medical professionals: public site, LMS academy, and admin portal, built from scratch.",
    ],
    team: [
      "Proyecto en solitario. Lo llevé de punta a punta: producto, arquitectura, las tres apps React, la API PHP, la base de datos y el despliegue.",
      "Solo project. I owned it end to end: product, architecture, all three React apps, the PHP API, database, and deployment.",
    ],
    over: [
      "Meduco es una plataforma de educación médica continua para preparación de exámenes (EHEP / CACES). Soy dueño del producto de punta a punta: un monorepo de tres apps React independientes más una API REST en PHP, desde la arquitectura y el desarrollo hasta el despliegue. Su función estrella es el Simulador, un banco central de preguntas que los estudiantes convierten en exámenes de práctica personalizados.",
      "Meduco is a continuing-medical-education platform for exam prep (EHEP / CACES). I own the product end to end: a monorepo of three independent React apps plus a PHP REST API, from architecture and development to deployment. Its flagship feature is the Simulator, a central question bank students turn into personalized practice exams.",
    ],
    problem: [
      "La preparación para exámenes médicos estaba dispersa en varias herramientas. No había un solo lugar para que los estudiantes estudiaran con un banco de preguntas real, armaran exámenes de práctica y siguieran su progreso, ni un CMS unificado para que el equipo gestionara cursos, eventos y contenido.",
      "Prep for medical board exams was scattered across tools. There was no single place for students to study from a real question bank, build custom practice exams, and track progress, and no unified CMS for the team to manage courses, events, and content.",
    ],
    did: [
      "Construí un monorepo con tres SPAs en React 18 + Vite (sitio público, academia del estudiante y CMS admin) sobre una API REST en PHP a medida con autenticación JWT y MySQL. La academia entrega el Simulador: quizzes personalizados por materia y estado, modo examen cronometrado, un motor de repaso espaciado SM-2 y un reto diario con rachas. El panel admin gestiona el banco de preguntas (con importación por Excel), cursos, eventos, medios y permisos por rol. Todo se despliega automáticamente con GitHub Actions.",
      "I built a monorepo with three React 18 + Vite SPAs (public site, student academy, and admin CMS) on top of a custom PHP REST API with JWT auth over MySQL. The academy delivers the Simulator: custom quizzes by subject and state, timed exam mode, an SM-2 spaced-repetition engine, and a daily challenge with streaks. The admin panel manages the question bank (with Excel import), courses, events, media, and role-based permissions. Everything deploys automatically through GitHub Actions.",
    ],
    results: [
      ["En producción en meducoeduca.com sobre cuatro subdominios.", "Live in production at meducoeduca.com across four subdomains."],
      [
        "Simulador con repaso espaciado SM-2, modo examen cronometrado y reto diario.",
        "Simulator with SM-2 spaced repetition, timed exam mode, and a daily challenge.",
      ],
      [
        "CMS por roles (Super Admin, Admin, Editor, Autor) con importación de preguntas por Excel.",
        "Role-based CMS (Super Admin, Admin, Editor, Author) with Excel question import.",
      ],
      ["CI/CD automatizado por ramas (develop a staging, main a producción).", "Fully automated branch-based CI/CD (develop to staging, main to production)."],
    ],
    dec: [
      [
        ["Una API PHP a medida en vez de un framework", "A lean custom PHP API instead of a framework"],
        [
          "Construí un router pequeño (router.php) con 20 controllers enfocados sobre PDO en vez de traer Laravel o Symfony. El destino era hosting compartido (Hostinger) sin paso de build en el servidor, así que una app liviana en dependencias despliega más rápido, cuesta menos y es más fácil de razonar. El trade-off: implementé a mano el routing, la auth JWT, el CORS y el rate limiting, así que mantuve cada pieza pequeña y auditable.",
          "I built a small router (router.php) with 20 focused controllers over PDO instead of pulling in Laravel or Symfony. The target was shared hosting (Hostinger) with no server-side build step, so a dependency-light app deploys faster, costs less, and stays easy to reason about. The trade-off is that I hand-rolled routing, JWT auth, CORS, and rate limiting, so I kept each piece small and auditable.",
        ],
      ],
      [
        ["WordPress headless para el blog, no para la app", "Headless WordPress for the blog, not the app"],
        [
          "El blog necesita una experiencia de edición familiar para editores no técnicos, así que vive en un WordPress headless que el sitio público consume vía wp-json/wp/v2, mientras el producto (cursos, simulador, admin) se queda en la API a medida. Los editores tienen un buen CMS sin acoplar el core a WordPress.",
          "The blog needs a familiar authoring experience for non-technical editors, so it lives in a headless WordPress the public site reads via wp-json/wp/v2, while the product (courses, simulator, admin) stays on the custom API. Editors get a great CMS without coupling the core app to WordPress.",
        ],
      ],
      [
        ["Tres SPAs en un monorepo", "Three SPAs in one monorepo"],
        [
          "El sitio público, la academia y el admin tienen audiencias, auth y destinos de deploy distintos (subdominios separados), así que los mantuve como apps Vite independientes en un solo repo: historia y CI compartidos, pero builds y radio de impacto independientes, así que un bug en admin nunca tumba el sitio público.",
          "Public site, student academy, and admin have different audiences, auth, and deploy targets (separate subdomains), so I kept them as independent Vite apps in a single repo: shared history and CI, but independent builds and blast radius, so a bug in admin can never take down the public site.",
        ],
      ],
      [
        ["JWT sin estado que falla cerrado", "Stateless JWT that fails closed"],
        [
          "La auth es JWT para que la API sea stateless entre subdominios. Hice el secreto de firma obligatorio: si falta, el backend rechaza todos los tokens en vez de aceptarlos en silencio: un deploy mal configurado falla cerrado, no abierto.",
          "Auth is JWT so the API stays stateless across subdomains. I made the signing secret mandatory: if it is missing, the backend rejects every token instead of silently accepting them: a misconfigured deploy fails closed, not open.",
        ],
      ],
      [
        ["Repaso espaciado SM-2 en el Simulador", "SM-2 spaced repetition in the Simulator"],
        [
          "En vez de práctica aleatoria, implementé un algoritmo tipo SM-2 que reprograma las preguntas falladas y pendientes de cada estudiante, para que el tiempo de estudio apunte a las áreas débiles. Esa es la diferencia entre un quiz y una herramienta de estudio real.",
          "Instead of random practice, I implemented an SM-2-style algorithm that reschedules each student’s failed and pending questions, so study time targets weak areas. That is the difference between a quiz and a real study tool.",
        ],
      ],
    ],
    chal: [
      [
        ["Servir uploads sin exponer el servidor", "Serving uploads without exposing the server"],
        [
          "Los archivos subidos viven bajo /uploads, pero esa ruta nunca debe filtrar el código ni el .env. En router.php confiné el serving a /uploads, resolví rutas reales para bloquear traversal (p. ej. /uploads/../.env), permití solo MIME de imagen y PDF, y puse X-Content-Type-Options: nosniff.",
          "Uploaded files live under /uploads, but that same path must never leak source code or the .env. In router.php I confined serving to /uploads, resolved real paths to block traversal (e.g. /uploads/../.env), whitelisted image and PDF MIME types, and set X-Content-Type-Options: nosniff.",
        ],
      ],
      [
        ["CORS entre cuatro subdominios, con seguridad", "CORS across four subdomains, safely"],
        [
          "Tres frontends en subdominios distintos llaman a la API con credenciales. En vez de un comodín abierto, reflejo solo los orígenes que cumplen un regex estricto para *.meducoeduca.com (más localhost en dev), y solo entonces permito credenciales.",
          "Three frontends on different subdomains call the API with credentials. Instead of a blanket wildcard, I reflect only origins matching a strict regex for *.meducoeduca.com (plus localhost in dev), and only then allow credentials.",
        ],
      ],
      [
        ["Importación masiva de preguntas por Excel", "Bulk question import from Excel"],
        [
          "Los admins necesitaban cargar el banco de preguntas rápido. Construí una importación XLSX que parsea la hoja en el admin y la normaliza y valida en el servidor, convirtiendo una hoja de cálculo en cientos de preguntas listas con sus opciones.",
          "Admins needed to load the question bank fast. I built an XLSX import that parses the spreadsheet in the admin app and normalizes and validates it server-side, turning a spreadsheet into hundreds of ready questions with their options.",
        ],
      ],
    ],
    hl: [
      ["Monorepo: 3 SPAs React + una API REST PHP a medida sobre MySQL", "Monorepo: 3 React SPAs + a custom PHP REST API on MySQL"],
      [
        "LMS a medida con Simulador: repaso espaciado SM-2, exámenes cronometrados, reto diario",
        "Custom LMS with a Simulator: SM-2 spaced repetition, timed exams, daily challenge",
      ],
      ["Auth JWT, CMS por roles, blog en WordPress headless", "JWT auth, role-based CMS, headless WordPress blog"],
      ["CI/CD automatizado a Hostinger con GitHub Actions", "Automated CI/CD to Hostinger via GitHub Actions"],
      ["En producción en meducoeduca.com", "Live in production at meducoeduca.com"],
    ],
    stack: ["React 18", "Vite", "Tailwind", "PHP 7.4+", "PDO", "MySQL 8", "JWT", "WordPress (headless)", "GitHub Actions"],
    links: [{ label: "meducoeduca.com", href: "https://meducoeduca.com" }],
    m: [
      [
        ["3", "3"],
        ["apps React + API PHP", "React apps + PHP API"],
      ],
      [
        ["SM-2", "SM-2"],
        ["motor de repaso espaciado", "spaced-repetition engine"],
      ],
    ],
    g: [
      [
        "/img/cases/meduco-1.jpg",
        [
          "Armador del Simulador: el estudiante crea un examen a medida por materia, estado de la pregunta (no respondidas, falladas, marcadas) y cantidad.",
          "Simulator builder: students assemble a custom exam by topic, question state (unanswered, failed, marked) and length.",
        ],
      ],
      [
        "/img/cases/meduco-2.jpg",
        [
          "Rindiendo un simulador: preguntas de casos clínicos reales con puntaje en vivo, barra de progreso y modo examen cronometrado.",
          "Taking a simulator: real clinical-case questions with live score, progress bar and timed exam mode.",
        ],
      ],
      [
        "/img/cases/meduco-3.jpg",
        [
          "Academia del estudiante (el LMS a medida): lecciones en video con temario, notas, recursos y seguimiento de progreso.",
          "Student academy (the custom LMS): video lessons with syllabus, notes, resources and progress tracking.",
        ],
      ],
      [
        "/img/cases/meduco-4.jpg",
        [
          "Dashboard admin: KPIs de cursos, estudiantes, leads y blog, con gráficos de adquisición de estudiantes y mezcla de cursos.",
          "Admin dashboard: KPIs for courses, students, leads and blog, with student-acquisition and course-mix charts.",
        ],
      ],
    ],
    d: [
      [
        ["Diagrama de contenedores", "Container diagram"],
        '<svg viewBox="-60 -140 1360 1300" role="img" aria-label="Meduco container diagram: visitors, students and admins use three React apps that call a PHP REST API backed by MySQL; the public site also pulls the blog from a headless WordPress; external SMTP and reCAPTCHA; deployed by GitHub Actions to Hostinger">\n<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0.5,0.8 L9,5 L0.5,9.2" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>\n<text class="h" x="40" y="44" font-size="24" text-anchor="start">Meduco: container diagram</text>\n<text class="mut" x="42" y="70" font-size="14" text-anchor="start">C4 level 2 · runtime containers, actors and external systems</text>\n<circle class="actor" cx="190" cy="66" r="11"/>\n<line class="actor" x1="190" y1="77" x2="190" y2="96"/>\n<path class="actor" d="M174,100 q16,-22 32,0"/>\n<text class="a-ext" x="190" y="122" font-size="13.5" text-anchor="middle">Visitor</text>\n<circle class="actor" cx="590" cy="66" r="11"/>\n<line class="actor" x1="590" y1="77" x2="590" y2="96"/>\n<path class="actor" d="M574,100 q16,-22 32,0"/>\n<text class="a-ext" x="590" y="122" font-size="13.5" text-anchor="middle">Student</text>\n<circle class="actor" cx="990" cy="66" r="11"/>\n<line class="actor" x1="990" y1="77" x2="990" y2="96"/>\n<path class="actor" d="M974,100 q16,-22 32,0"/>\n<text class="a-ext" x="990" y="122" font-size="13.5" text-anchor="middle">Admin</text>\n<g transform="rotate(-0.5 190 231)"><rect class="bx dev" x="40" y="156" width="300" height="150" rx="10"/></g>\n<text class="t" x="58" y="188" font-size="20" text-anchor="start">Website</text>\n<text class="a-dev" x="58" y="210" font-size="13.5" text-anchor="start">React · Vite · Tailwind</text>\n<text class="mut" x="58" y="232" font-size="13" text-anchor="start">public site · blog</text>\n<text class="mut" x="58" y="249" font-size="13" text-anchor="start">events · simulator demo</text>\n<text class="mut" x="58" y="266" font-size="13" text-anchor="start">meducoeduca.com</text>\n<g transform="rotate(0.5 590 231)"><rect class="bx dev" x="440" y="156" width="300" height="150" rx="10"/></g>\n<text class="t" x="458" y="188" font-size="20" text-anchor="start">Academia</text>\n<text class="a-dev" x="458" y="210" font-size="13.5" text-anchor="start">React · Vite · react-player</text>\n<text class="mut" x="458" y="232" font-size="13" text-anchor="start">student portal · courses</text>\n<text class="mut" x="458" y="249" font-size="13" text-anchor="start">simulator · daily challenge</text>\n<text class="mut" x="458" y="266" font-size="13" text-anchor="start">academia.meducoeduca.com</text>\n<g transform="rotate(-0.4 990 231)"><rect class="bx dev" x="840" y="156" width="300" height="150" rx="10"/></g>\n<text class="t" x="858" y="188" font-size="20" text-anchor="start">Admin</text>\n<text class="a-dev" x="858" y="210" font-size="13.5" text-anchor="start">React · Quill · Recharts</text>\n<text class="mut" x="858" y="232" font-size="13" text-anchor="start">CMS · students · media</text>\n<text class="mut" x="858" y="249" font-size="13" text-anchor="start">question bank · analytics</text>\n<text class="mut" x="858" y="266" font-size="13" text-anchor="start">admin.meducoeduca.com</text>\n<path class="flow" d="M190,124 L190,156" marker-end="url(#ah)"/>\n<path class="flow" d="M590,124 L590,156" marker-end="url(#ah)"/>\n<path class="flow" d="M990,124 L990,156" marker-end="url(#ah)"/>\n<g transform="rotate(0.4 620 475)"><rect class="bx pm" x="340" y="400" width="560" height="150" rx="10"/></g>\n<text class="t" x="358" y="432" font-size="20" text-anchor="start">PHP REST API</text>\n<text class="a-pm" x="358" y="454" font-size="13.5" text-anchor="start">PHP · router.php · 20 controllers · JWT auth</text>\n<text class="mut" x="358" y="476" font-size="13" text-anchor="start">api.meducoeduca.com</text>\n<text class="mut" x="358" y="493" font-size="13" text-anchor="start">auth · courses · enrollments · progress</text>\n<text class="mut" x="358" y="510" font-size="13" text-anchor="start">quiz · simulator · events · media</text>\n<path class="flow" d="M210,306 Q291,306 372,400" marker-end="url(#ah)"/>\n<path class="flow" d="M590,306 L590,400" marker-end="url(#ah)"/>\n<text class="mut sm" x="590" y="360" font-size="12.5" text-anchor="middle">HTTPS · REST · Bearer JWT</text>\n<path class="flow" d="M990,306 Q929,306 868,400" marker-end="url(#ah)"/>\n<g transform="rotate(-0.5 175 475)"><rect class="bx pm" x="40" y="400" width="270" height="150" rx="10"/></g>\n<text class="t" x="58" y="432" font-size="19" text-anchor="start">WordPress</text>\n<text class="a-pm" x="58" y="454" font-size="13.5" text-anchor="start">headless CMS</text>\n<text class="mut" x="58" y="476" font-size="13" text-anchor="start">wp.meducoeduca.com</text>\n<text class="mut" x="58" y="493" font-size="13" text-anchor="start">wp-json/wp/v2 · posts + categories</text>\n<text class="mut" x="58" y="510" font-size="13" text-anchor="start">authored in WP admin · own DB</text>\n<path class="flow" d="M150,306 L150,400" marker-end="url(#ah)"/>\n<text class="mut sm" x="150" y="356" font-size="12.5" text-anchor="middle">blog · wp-json/wp/v2</text>\n<g><rect class="bx ext" x="960" y="392" width="240" height="62" rx="10"/></g>\n<text class="a-ext" x="980" y="420" font-size="14" text-anchor="start">SMTP server</text>\n<text class="mut" x="980" y="440" font-size="12" text-anchor="start">password reset · notifications</text>\n<g><rect class="bx ext" x="960" y="470" width="240" height="62" rx="10"/></g>\n<text class="a-ext" x="980" y="498" font-size="14" text-anchor="start">reCAPTCHA</text>\n<text class="mut" x="980" y="518" font-size="12" text-anchor="start">events anti-spam</text>\n<path class="flow" d="M900,428 L960,423" marker-end="url(#ah)"/>\n<text class="mut sm" x="930" y="416" font-size="12.5" text-anchor="middle">email</text>\n<path class="flow" d="M900,470 L960,501" marker-end="url(#ah)"/>\n<text class="mut sm" x="930" y="462" font-size="12.5" text-anchor="middle">verify</text>\n<g transform="rotate(-0.5 510 680)"><rect class="bx abm" x="340" y="610" width="340" height="140" rx="10"/></g>\n<text class="t" x="358" y="642" font-size="20" text-anchor="start">MySQL 8</text>\n<text class="a-abm" x="358" y="664" font-size="13.5" text-anchor="start">PDO</text>\n<text class="mut" x="358" y="686" font-size="13" text-anchor="start">all app data +</text>\n<text class="mut" x="358" y="703" font-size="13" text-anchor="start">the sim_* tables</text>\n<g transform="rotate(0.5 810 680)"><rect class="bx abm" x="720" y="610" width="180" height="140" rx="10"/></g>\n<text class="t" x="738" y="642" font-size="20" text-anchor="start">Media</text>\n<text class="a-abm" x="738" y="664" font-size="13.5" text-anchor="start">backend/uploads</text>\n<text class="mut" x="738" y="686" font-size="13" text-anchor="start">secure</text>\n<text class="mut" x="738" y="703" font-size="13" text-anchor="start">file serving</text>\n<path class="flow" d="M470,550 L470,610" marker-end="url(#ah)"/>\n<text class="mut sm" x="470" y="585" font-size="12.5" text-anchor="middle">SQL / PDO</text>\n<path class="flow" d="M800,550 L800,610" marker-end="url(#ah)"/>\n<text class="mut sm" x="800" y="585" font-size="12.5" text-anchor="middle">read/write</text>\n<text class="t" x="40" y="806" font-size="18" text-anchor="start">CI / CD</text>\n<g><rect class="bx ext" x="40" y="820" width="190" height="60" rx="10"/></g>\n<text class="a-ext" x="58" y="848" font-size="13.5" text-anchor="start">GitHub repo</text>\n<text class="mut" x="58" y="866" font-size="11.5" text-anchor="start">main · develop</text>\n<g><rect class="bx ext" x="300" y="820" width="230" height="60" rx="10"/></g>\n<text class="a-ext" x="318" y="848" font-size="13.5" text-anchor="start">GitHub Actions</text>\n<text class="mut" x="318" y="866" font-size="11.5" text-anchor="start">build 3 apps · commit dist/</text>\n<g><rect class="bx ext" x="600" y="820" width="220" height="60" rx="10"/></g>\n<text class="a-ext" x="618" y="848" font-size="13.5" text-anchor="start">Hostinger</text>\n<text class="mut" x="618" y="866" font-size="11.5" text-anchor="start">webhook pull</text>\n<path class="flow" d="M230,850 L300,850" marker-end="url(#ah)"/>\n<path class="flow" d="M530,850 L600,850" marker-end="url(#ah)"/>\n<text class="mut" x="40" y="905" font-size="12.5" text-anchor="start">on push · develop → staging · main → production</text>\n<text class="legend" x="900" y="812" font-size="13" text-anchor="start">Legend</text>\n<rect class="bx dev" x="900" y="822" width="20" height="14" rx="3"/>\n<text class="legend" x="928" y="834" font-size="12" text-anchor="start">frontend app</text>\n<rect class="bx pm" x="900" y="844" width="20" height="14" rx="3"/>\n<text class="legend" x="928" y="856" font-size="12" text-anchor="start">backend / API</text>\n<rect class="bx abm" x="900" y="866" width="20" height="14" rx="3"/>\n<text class="legend" x="928" y="878" font-size="12" text-anchor="start">data store</text>\n<rect class="bx ext" x="900" y="888" width="20" height="14" rx="3"/>\n<text class="legend" x="928" y="900" font-size="12" text-anchor="start">external / CI-CD</text>\n</svg>',
      ],
      [
        ["El Simulador por dentro", "Inside the Simulator"],
        '<svg viewBox="-60 -140 1420 1270" role="img" aria-label="Meduco simulator component diagram: the academia UI drives a vertical pipeline (access guard, session engine, answer grader, SM-2, analytics) inside the PHP API; question bank and daily challenge are feeder services; all persist to the sim_ tables in MySQL">\n<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0.5,0.8 L9,5 L0.5,9.2" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>\n<text class="h" x="40" y="44" font-size="24" text-anchor="start">Meduco: the Simulator (component diagram)</text>\n<text class="mut" x="42" y="70" font-size="14" text-anchor="start">C4 level 3 · inside the PHP API\'s SimulatorController + the academia UI</text>\n<g transform="rotate(-0.4 560 162)"><rect class="bx dev" x="430" y="110" width="260" height="104" rx="10"/></g>\n<text class="t" x="448" y="142" font-size="20" text-anchor="start">Simulador.jsx</text>\n<text class="a-dev" x="448" y="164" font-size="13.5" text-anchor="start">React page (student)</text>\n<text class="mut" x="448" y="186" font-size="13" text-anchor="start">build and take quizzes</text>\n<g transform="rotate(0.4 560 302)"><rect class="bx pm" x="430" y="250" width="260" height="104" rx="10"/></g>\n<text class="t" x="448" y="282" font-size="20" text-anchor="start">Access Guard</text>\n<text class="a-pm" x="448" y="304" font-size="13.5" text-anchor="start">sim_access</text>\n<text class="mut" x="448" y="326" font-size="13" text-anchor="start">checks JWT + simulator access</text>\n<g transform="rotate(-0.4 560 442)"><rect class="bx pm" x="430" y="390" width="260" height="104" rx="10"/></g>\n<text class="t" x="448" y="422" font-size="20" text-anchor="start">Session Engine</text>\n<text class="a-pm" x="448" y="444" font-size="13.5" text-anchor="start">sim_sessions</text>\n<text class="mut" x="448" y="466" font-size="13" text-anchor="start">builds quiz by subject / state / count</text>\n<g transform="rotate(0.4 560 582)"><rect class="bx pm" x="430" y="530" width="260" height="104" rx="10"/></g>\n<text class="t" x="448" y="562" font-size="20" text-anchor="start">Answer Grader</text>\n<text class="a-pm" x="448" y="584" font-size="13.5" text-anchor="start">sim_session_questions</text>\n<text class="mut" x="448" y="606" font-size="13" text-anchor="start">grades answers · timed exam mode</text>\n<g transform="rotate(-0.4 560 722)"><rect class="bx pm" x="430" y="670" width="260" height="104" rx="10"/></g>\n<text class="t" x="448" y="702" font-size="20" text-anchor="start">SM-2 Spaced Repetition</text>\n<text class="a-pm" x="448" y="724" font-size="13.5" text-anchor="start">sim_question_history</text>\n<text class="mut" x="448" y="746" font-size="13" text-anchor="start">reschedules failed / pending</text>\n<g transform="rotate(0.4 560 862)"><rect class="bx pm" x="430" y="810" width="260" height="104" rx="10"/></g>\n<text class="t" x="448" y="842" font-size="20" text-anchor="start">Analytics / Overview</text>\n<text class="a-pm" x="448" y="864" font-size="13.5" text-anchor="start">reads history</text>\n<text class="mut" x="448" y="886" font-size="13" text-anchor="start">preparation stats per subject</text>\n<g transform="rotate(-0.5 185 302)"><rect class="bx dev" x="60" y="250" width="250" height="104" rx="10"/></g>\n<text class="t" x="78" y="282" font-size="20" text-anchor="start">Question-bank admin</text>\n<text class="a-dev" x="78" y="304" font-size="13.5" text-anchor="start">admin app</text>\n<text class="mut" x="78" y="326" font-size="13" text-anchor="start">CRUD + Excel (XLSX) import</text>\n<g transform="rotate(0.5 185 442)"><rect class="bx pm" x="60" y="390" width="250" height="104" rx="10"/></g>\n<text class="t" x="78" y="422" font-size="20" text-anchor="start">Question Bank</text>\n<text class="a-pm" x="78" y="444" font-size="13.5" text-anchor="start">sim_subjects · sim_questions</text>\n<text class="mut" x="78" y="466" font-size="13" text-anchor="start">subjects, questions, options</text>\n<g transform="rotate(-0.5 185 722)"><rect class="bx dev" x="60" y="670" width="250" height="104" rx="10"/></g>\n<text class="t" x="78" y="702" font-size="20" text-anchor="start">DailyChallenge.jsx</text>\n<text class="a-dev" x="78" y="724" font-size="13.5" text-anchor="start">React (student)</text>\n<text class="mut" x="78" y="746" font-size="13" text-anchor="start">one question a day + streak</text>\n<g transform="rotate(0.5 185 862)"><rect class="bx pm" x="60" y="810" width="250" height="104" rx="10"/></g>\n<text class="t" x="78" y="842" font-size="20" text-anchor="start">Daily Challenge</text>\n<text class="a-pm" x="78" y="864" font-size="13.5" text-anchor="start">sim_daily_attempts</text>\n<text class="mut" x="78" y="886" font-size="13" text-anchor="start">daily question + streak logic</text>\n<g><rect class="bx abm" x="770" y="390" width="530" height="524" rx="10"/></g>\n<text class="t" x="792" y="424" font-size="19" text-anchor="start">MySQL 8 · the sim_* tables</text>\n<rect class="bx pm" x="792" y="448" width="230" height="28" rx="6"/>\n<text class="mut" x="804" y="467" font-size="13" text-anchor="start">sim_subjects</text>\n<rect class="bx pm" x="1042" y="448" width="230" height="28" rx="6"/>\n<text class="mut" x="1054" y="467" font-size="13" text-anchor="start">sim_questions</text>\n<rect class="bx pm" x="792" y="490" width="230" height="28" rx="6"/>\n<text class="mut" x="804" y="509" font-size="13" text-anchor="start">sim_question_options</text>\n<rect class="bx pm" x="1042" y="490" width="230" height="28" rx="6"/>\n<text class="mut" x="1054" y="509" font-size="13" text-anchor="start">sim_access</text>\n<rect class="bx pm" x="792" y="532" width="230" height="28" rx="6"/>\n<text class="mut" x="804" y="551" font-size="13" text-anchor="start">sim_sessions</text>\n<rect class="bx pm" x="1042" y="532" width="230" height="28" rx="6"/>\n<text class="mut" x="1054" y="551" font-size="13" text-anchor="start">sim_session_questions</text>\n<rect class="bx pm" x="792" y="574" width="230" height="28" rx="6"/>\n<text class="mut" x="804" y="593" font-size="13" text-anchor="start">sim_question_history</text>\n<rect class="bx pm" x="1042" y="574" width="230" height="28" rx="6"/>\n<text class="mut" x="1054" y="593" font-size="13" text-anchor="start">sim_daily_attempts</text>\n<text class="legend" x="792" y="898" font-size="11.5" text-anchor="start">written by the components on the left and center</text>\n<path class="flow" d="M560,214 L560,250" marker-end="url(#ah)"/>\n<text class="mut sm" x="630.0" y="236.0" font-size="12.5" text-anchor="start">request</text>\n<path class="flow" d="M560,354 L560,390" marker-end="url(#ah)"/>\n<text class="mut sm" x="630.0" y="376.0" font-size="12.5" text-anchor="start">authorized</text>\n<path class="flow" d="M560,494 L560,530" marker-end="url(#ah)"/>\n<text class="mut sm" x="630.0" y="516.0" font-size="12.5" text-anchor="start">answers</text>\n<path class="flow" d="M560,634 L560,670" marker-end="url(#ah)"/>\n<text class="mut sm" x="630.0" y="656.0" font-size="12.5" text-anchor="start">update SM-2</text>\n<path class="flow" d="M560,774 L560,810" marker-end="url(#ah)"/>\n<text class="mut sm" x="630.0" y="796.0" font-size="12.5" text-anchor="start">stats</text>\n<path class="flow" d="M185,354 L185,390" marker-end="url(#ah)"/>\n<text class="mut sm" x="255.0" y="376.0" font-size="12.5" text-anchor="start">import</text>\n<path class="flow" d="M310,442 L430,442" marker-end="url(#ah)"/>\n<text class="mut sm" x="370.0" y="432.0" font-size="12.5" text-anchor="middle">reads Qs</text>\n<path class="flow" d="M185,774 L185,810" marker-end="url(#ah)"/>\n<text class="mut sm" x="235.0" y="796.0" font-size="12.5" text-anchor="start">play</text>\n<path class="flow" d="M690,442 L770,442" marker-end="url(#ah)"/>\n<text class="mut sm" x="730.0" y="434.0" font-size="12.5" text-anchor="middle">sessions</text>\n<path class="flow" d="M690,582 L770,582" marker-end="url(#ah)"/>\n<text class="mut sm" x="730.0" y="574.0" font-size="12.5" text-anchor="middle">answers</text>\n<path class="flow" d="M690,722 L770,722" marker-end="url(#ah)"/>\n<text class="mut sm" x="730.0" y="714.0" font-size="12.5" text-anchor="middle">history</text>\n<path class="flow" d="M770,862 L690,862" marker-end="url(#ah)"/>\n<text class="mut sm" x="730.0" y="854.0" font-size="12.5" text-anchor="middle">reads</text>\n</svg>',
      ],
    ],
  },
  graviny: {
    name: "Graviny",
    role: ["Desarrollador Web y de Plataforma", "Web &amp; Platform Developer"],
    when: "2025 - Present",
    summary: [
      "Un sitio bilingüe para una consultora de marketing con portal de administración a medida, blog en WordPress headless y captura de leads, construido y desplegado de punta a punta.",
      "A bilingual website for a marketing consultancy with a custom admin portal, a headless WordPress blog, and lead capture, built and deployed end to end.",
    ],
    team: [
      "Construí y lancé toda la plataforma web de punta a punta: el sitio público, el portal admin, la integración del blog headless y el despliegue.",
      "I built and shipped the entire web platform end to end: the public site, the admin portal, the headless blog integration, and the deployment.",
    ],
    over: [
      "La plataforma web completa de una consultora de marketing: un sitio público bilingüe (EN/ES), un portal de administración a medida y un blog en WordPress headless, sobre un backend liviano en PHP + MySQL. Construí y lancé todo el lado técnico, desde el frontend en React y el portal admin hasta la integración del blog y el despliegue a hosting compartido.",
      "The full web platform for a marketing consultancy: a bilingual (EN/ES) public site, a custom admin portal, and a headless WordPress blog, on a lean PHP + MySQL backend. I built and shipped the whole technical side, from the React frontend and the admin portal to the blog integration and the deployment to shared hosting.",
    ],
    problem: [
      "La consultora necesitaba una presencia web bilingüe y profesional que capturara leads y permitiera al equipo publicar y gestionar contenido sin tocar código, corriendo de forma económica en hosting compartido en vez de un stack pesado gestionado.",
      "The consultancy needed a professional bilingual web presence that captured leads and let the team publish and manage content without touching code, running affordably on shared hosting rather than a heavy managed stack.",
    ],
    did: [
      "Construí el frontend como dos builds separados desde un mismo codebase React + Vite: el sitio público de marketing (servicios, portafolio, blog, contacto, newsletter, con Framer Motion e i18n EN/ES completo) y un portal admin a medida (dashboard, gestión de leads y suscriptores). Ambos hablan con una API liviana en PHP + MySQL que captura leads y suscriptores y alimenta el admin, con auth segura (bcrypt, throttling de intentos de login, sesiones por token). El blog corre en un WordPress headless que el sitio consume por REST, para que editores no técnicos tengan un CMS familiar. Todo se despliega a Hostinger con builds versionados y reproducibles.",
      "I built the frontend as two separate builds from one React + Vite codebase: the public marketing site (services, portfolio, blog, contact, newsletter, with Framer Motion and full EN/ES i18n) and a custom admin portal (dashboard, leads and subscriber management). Both talk to a lean PHP + MySQL API that captures leads and subscribers and powers the admin, with secure auth (bcrypt, login-attempt throttling, token sessions). The blog runs on a headless WordPress the site consumes over REST, so non-technical editors get a familiar CMS. Everything ships to Hostinger through reproducible, versioned deploy builds.",
    ],
    results: [
      [
        "Sitio de marketing bilingüe en producción: servicios, portafolio, blog y contacto.",
        "Live bilingual marketing site: services, portfolio, blog, and contact.",
      ],
      ["Portal admin a medida con dashboard y gestión de leads y suscriptores.", "Custom admin portal with a dashboard and leads and subscriber management."],
      ["Blog en WordPress headless integrado en el sitio React.", "Headless WordPress blog integrated into the React site."],
      ["Deploys versionados y reproducibles a Hostinger, hasta la v11.", "Reproducible, versioned deploys to Hostinger, shipped through v11."],
    ],
    dec: [
      [
        ["Dos builds aislados: sitio público y portal admin", "Two isolated builds: public site and admin portal"],
        [
          "En vez de una sola app con un área admin escondida, construyo el sitio público y el portal admin como dos builds Vite separados desde el mismo repo, servidos en entradas distintas. El admin nunca viaja dentro del bundle público (el dev server incluso bloquea /admin), así un visitante del sitio de marketing nunca llega al código de admin y ambos se despliegan y cachean por separado.",
          "Rather than ship one app with a hidden admin area, I build the public site and the admin portal as two separate Vite builds from the same repo, served on different entry points. The admin never ships inside the public bundle (the dev server even blocks /admin), so a marketing site visitor can never reach admin code and the two can be deployed and cached independently.",
        ],
      ],
      [
        ["WordPress headless solo para el blog", "Headless WordPress for the blog only"],
        [
          "El blog necesita un editor familiar para autores no técnicos, así que vive en un WordPress headless que el sitio React lee por REST, mientras el resto del sitio se queda como un frontend a medida y rápido. Los editores tienen un CMS real sin que el sitio herede temas, plugins o rendimiento de WordPress.",
          "The blog needs a familiar editor for non-technical authors, so it lives in a headless WordPress the React site reads over REST, while the rest of the site stays a fast custom frontend. Editors get a real CMS without the marketing site inheriting WordPress themes, plugins, or performance.",
        ],
      ],
      [
        ["PHP + MySQL liviano en hosting compartido, no un framework pesado", "Lean PHP + MySQL on shared hosting, not a heavy framework"],
        [
          "Para una consultora pequeña, un backend liviano en PHP + MySQL sobre Hostinger es la opción pragmática: barato, sin paso de build en el servidor y fácil de traspasar. El trade-off es implementar a mano la auth y el routing, que mantuve pequeños y aseguré a propósito.",
          "For a small consultancy, a dependency-light PHP + MySQL backend on Hostinger is the pragmatic choice: cheap, no server build step, and easy to hand off. The trade-off is hand-rolling auth and routing, which I kept small and secured deliberately.",
        ],
      ],
      [
        ["Bilingüe desde el día uno", "Bilingual from day one"],
        [
          "La consultora atiende mercados en inglés y español, así que todo el sitio se maneja con un contexto de idioma y una única fuente de traducciones en vez de páginas duplicadas, manteniendo ambos idiomas sincronizados a medida que crece el contenido.",
          "The consultancy serves both English and Spanish markets, so the whole site is driven by a language context and a single translations source rather than duplicated pages, keeping both languages in sync as content grows.",
        ],
      ],
    ],
    chal: [
      [
        ["Asegurar un admin público en hosting compartido", "Securing a public admin on shared hosting"],
        [
          "Sin auth de framework en la que apoyarme, aseguré el admin a mano: hashing bcrypt, una tabla de intentos de login para throttling y bloqueo, sesiones por token y protección con .htaccess, para que un ataque de fuerza bruta a un admin expuesto a internet no avance.",
          "With no framework auth to lean on, I secured the admin myself: bcrypt password hashing, a login-attempts table for throttling and lockout, token-based sessions, and .htaccess protection, so a brute-force attempt on an internet-facing admin does not get far.",
        ],
      ],
      [
        ["Dos SPAs, una API y WordPress bajo un mismo dominio", "Two SPAs, an API, and WordPress under one domain"],
        [
          "En un solo dominio de Hostinger conviven el sitio público, el portal admin, la API PHP y el WordPress headless. Configuré el routing por .htaccess para que cada SPA caiga en su propia entrada, la API resuelva bajo su ruta y el blog de WordPress siga accesible, sin que las rutas se pisen.",
          "On one Hostinger domain the public site, the admin portal, the PHP API, and the headless WordPress all have to coexist. I set up .htaccess routing so each SPA falls back to its own entry, the API resolves under its path, and the WordPress blog stays reachable, without the routes stepping on each other.",
        ],
      ],
      [
        ["Deploys reproducibles a hosting compartido", "Reproducible deploys to shared hosting"],
        [
          "El hosting compartido no tiene CI, así que scripteé el deploy: un paso de build empaqueta el sitio, el admin y el backend compilados en un zip versionado (llegó hasta v11) que sube y descomprime igual cada vez, haciendo los releases repetibles y reversibles.",
          "Shared hosting has no CI, so I scripted the deploy: a build step packages the compiled site, admin, and backend into a versioned zip (shipped through v11) that uploads and unpacks the same way every time, making releases repeatable and rollback-able.",
        ],
      ],
    ],
    hl: [
      ["Dos builds desde un mismo codebase: sitio público + portal admin a medida", "Two builds from one codebase: public site + custom admin portal"],
      ["Sitio de marketing bilingüe (EN/ES) con Framer Motion", "Bilingual (EN/ES) marketing site with Framer Motion"],
      ["Blog en WordPress headless consumido por REST", "Headless WordPress blog consumed over REST"],
      ["Captura de leads y newsletter en una API liviana PHP + MySQL", "Lead + newsletter capture on a lean PHP + MySQL API"],
      ["Auth de admin segura y deploys reproducibles a Hostinger", "Secure admin auth and reproducible deploys to Hostinger"],
    ],
    stack: ["React 18", "Vite", "Tailwind", "Framer Motion", "React Router", "PHP", "MySQL", "WordPress (headless)", "Hostinger"],
    links: [{ label: "graviny.com", href: "https://www.graviny.com" }],
    m: [
      [
        ["2", "2"],
        ["builds: sitio + portal admin", "builds: site + admin portal"],
      ],
      [
        ["EN / ES", "EN / ES"],
        ["sitio bilingüe", "bilingual site"],
      ],
    ],
    g: [
      [
        "/img/cases/graviny-1.jpg",
        [
          "Portal de admin: el dashboard que construí para gestionar leads, suscriptores y contenido del blog, con métricas en vivo y desglose por servicio.",
          "Admin portal: the dashboard I built to manage leads, subscribers, and blog content, with live metrics and per-service breakdown.",
        ],
      ],
      [
        "/img/cases/graviny-2.jpg",
        [
          "Sitio de marketing público: sección de servicios animada, hecha en React con Framer Motion y bilingüe EN/ES.",
          "Public marketing site: an animated services section, built in React with Framer Motion and full EN/ES.",
        ],
      ],
      [
        "/img/cases/graviny-3.jpg",
        [
          "Blog headless: los artículos se editan en WordPress y el sitio React los renderiza a través de la API REST.",
          "Headless blog: articles authored in WordPress and rendered by the React site over the REST API.",
        ],
      ],
      [
        "/img/cases/graviny-4.jpg",
        [
          "Captación de leads: el formulario de contacto que alimenta directo el portal de admin, con validación y selección de servicio.",
          "Lead capture: the contact form that feeds straight into the admin portal, with validation and service selection.",
        ],
      ],
    ],
    d: [
      [
        ["Diagrama de contenedores", "Container diagram"],
        '<svg viewBox="-40 -80 1220 1030" role="img" aria-label="Graviny container diagram: visitors and admins use a public React site and a separate admin portal that call a PHP API on MySQL, with a headless WordPress blog, deployed to Hostinger">\n<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0.5,0.8 L9,5 L0.5,9.2" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>\n<text class="h" x="40" y="40" font-size="22" text-anchor="start">Graviny: container diagram</text>\n<text class="mut" x="42" y="66" font-size="13" text-anchor="start">C4 level 2 · two React builds + PHP/MySQL API + headless WordPress · deployed to Hostinger</text>\n<circle class="actor" cx="480" cy="74" r="11"/>\n<line class="actor" x1="480" y1="85" x2="480" y2="104"/>\n<path class="actor" d="M464,108 q16,-22 32,0"/>\n<text class="a-ext" x="480" y="130" font-size="13" text-anchor="middle">Visitor</text>\n<circle class="actor" cx="840" cy="74" r="11"/>\n<line class="actor" x1="840" y1="85" x2="840" y2="104"/>\n<path class="actor" d="M824,108 q16,-22 32,0"/>\n<text class="a-ext" x="840" y="130" font-size="13" text-anchor="middle">Admin</text>\n<g transform="rotate(-0.5 480 210)"><rect class="bx dev" x="330" y="158" width="300" height="104" rx="10"/></g>\n<text class="t" x="348" y="189" font-size="19" text-anchor="start">Public site</text>\n<text class="a-dev" x="348" y="210" font-size="13" text-anchor="start">React · Vite · Tailwind</text>\n<text class="mut" x="348" y="230" font-size="12.5" text-anchor="start">services · portfolio · blog</text>\n<text class="mut" x="348" y="246" font-size="12.5" text-anchor="start">contact · newsletter · EN/ES</text>\n<g transform="rotate(0.5 840 210)"><rect class="bx dev" x="700" y="158" width="280" height="104" rx="10"/></g>\n<text class="t" x="718" y="189" font-size="19" text-anchor="start">Admin portal</text>\n<text class="a-dev" x="718" y="210" font-size="13" text-anchor="start">React · Recharts</text>\n<text class="mut" x="718" y="230" font-size="12.5" text-anchor="start">dashboard · leads</text>\n<text class="mut" x="718" y="246" font-size="12.5" text-anchor="start">subscribers · content</text>\n<g><rect class="bx ext" x="40" y="160" width="250" height="96" rx="10"/></g>\n<text class="a-ext" x="58" y="188" font-size="14" text-anchor="start">WordPress</text>\n<text class="mut" x="58" y="208" font-size="12" text-anchor="start">headless CMS · blog</text>\n<text class="mut" x="58" y="228" font-size="12" text-anchor="start">consumed over REST</text>\n<path class="flow" d="M480,132 L480,158" marker-end="url(#ah)"/>\n<path class="flow" d="M840,132 L840,158" marker-end="url(#ah)"/>\n<path class="flow" d="M330,210 L290,208" marker-end="url(#ah)"/>\n<text class="mut" x="310.0" y="196" font-size="12" text-anchor="middle">blog · REST</text>\n<g transform="rotate(0.4 560 420)"><rect class="bx pm" x="380" y="360" width="360" height="120" rx="10"/></g>\n<text class="t" x="398" y="391" font-size="19" text-anchor="start">PHP API</text>\n<text class="a-pm" x="398" y="412" font-size="13" text-anchor="start">PHP · MySQL · secure auth</text>\n<text class="mut" x="398" y="432" font-size="12.5" text-anchor="start">leads · subscribers</text>\n<text class="mut" x="398" y="448" font-size="12.5" text-anchor="start">admin auth (bcrypt · tokens)</text>\n<path class="flow" d="M480,262 Q490,262 500,360" marker-end="url(#ah)"/>\n<text class="mut" x="470" y="316" font-size="12" text-anchor="middle">submit</text>\n<path class="flow" d="M840,262 Q760,262 680,360" marker-end="url(#ah)"/>\n<text class="mut" x="800" y="316" font-size="12" text-anchor="middle">HTTPS · token</text>\n<g transform="rotate(-0.5 560 655)"><rect class="bx abm" x="400" y="600" width="320" height="110" rx="10"/></g>\n<text class="t" x="418" y="631" font-size="19" text-anchor="start">MySQL</text>\n<text class="a-abm" x="418" y="652" font-size="13" text-anchor="start">Hostinger</text>\n<text class="mut" x="418" y="672" font-size="12.5" text-anchor="start">leads · subscribers · admins</text>\n<text class="mut" x="418" y="688" font-size="12.5" text-anchor="start">auth tokens · login attempts</text>\n<path class="flow" d="M560,480 L560,600" marker-end="url(#ah)"/>\n<text class="mut" x="560" y="545" font-size="12" text-anchor="middle">SQL</text>\n<text class="t" x="40" y="712" font-size="16" text-anchor="start">Deploy</text>\n<g><rect class="bx ext" x="40" y="726" width="210" height="54" rx="10"/></g>\n<text class="a-ext" x="58" y="750" font-size="12.5" text-anchor="start">build script</text>\n<text class="mut" x="58" y="768" font-size="11" text-anchor="start">site + admin + API</text>\n<g><rect class="bx ext" x="300" y="726" width="210" height="54" rx="10"/></g>\n<text class="a-ext" x="318" y="750" font-size="12.5" text-anchor="start">versioned zip</text>\n<text class="mut" x="318" y="768" font-size="11" text-anchor="start">v8 -> v11</text>\n<g><rect class="bx ext" x="560" y="726" width="230" height="54" rx="10"/></g>\n<text class="a-ext" x="578" y="750" font-size="12.5" text-anchor="start">Hostinger</text>\n<text class="mut" x="578" y="768" font-size="11" text-anchor="start">.htaccess routing</text>\n<path class="flow" d="M250,753 L300,753" marker-end="url(#ah)"/>\n<path class="flow" d="M510,753 L560,753" marker-end="url(#ah)"/>\n<text class="legend" x="880" y="702" font-size="13" text-anchor="start">Legend</text>\n<rect class="bx dev" x="880" y="712" width="20" height="14" rx="3"/>\n<text class="legend" x="908" y="724" font-size="12" text-anchor="start">frontend</text>\n<rect class="bx pm" x="880" y="734" width="20" height="14" rx="3"/>\n<text class="legend" x="908" y="746" font-size="12" text-anchor="start">backend / API</text>\n<rect class="bx abm" x="880" y="756" width="20" height="14" rx="3"/>\n<text class="legend" x="908" y="768" font-size="12" text-anchor="start">data store</text>\n<rect class="bx ext" x="880" y="778" width="20" height="14" rx="3"/>\n<text class="legend" x="908" y="790" font-size="12" text-anchor="start">external / deploy</text>\n</svg>',
      ],
      [
        ["El backend", "The backend"],
        '<svg viewBox="-40 -80 1200 1090" role="img" aria-label="Graviny backend component diagram: the public form submits leads and subscribers, the admin logs in through a secured auth component and manages leads on a dashboard, all persisted to MySQL">\n<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0.5,0.8 L9,5 L0.5,9.2" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>\n<text class="h" x="40" y="40" font-size="22" text-anchor="start">Graviny: the backend (component diagram)</text>\n<text class="mut" x="42" y="66" font-size="13" text-anchor="start">C4 level 3 · lead capture + secured admin auth on a PHP / MySQL API</text>\n<g transform="rotate(-0.5 185 202)"><rect class="bx dev" x="60" y="150" width="250" height="104" rx="10"/></g>\n<text class="t" x="78" y="181" font-size="19" text-anchor="start">Public form</text>\n<text class="a-dev" x="78" y="202" font-size="13" text-anchor="start">React (public site)</text>\n<text class="mut" x="78" y="222" font-size="12.5" text-anchor="start">contact + newsletter</text>\n<g transform="rotate(0.5 185 462)"><rect class="bx dev" x="60" y="410" width="250" height="104" rx="10"/></g>\n<text class="t" x="78" y="441" font-size="19" text-anchor="start">Admin portal</text>\n<text class="a-dev" x="78" y="462" font-size="13" text-anchor="start">React · Recharts</text>\n<text class="mut" x="78" y="482" font-size="12.5" text-anchor="start">login + dashboard</text>\n<g transform="rotate(0.4 575 172)"><rect class="bx pm" x="430" y="120" width="290" height="104" rx="10"/></g>\n<text class="t" x="448" y="151" font-size="19" text-anchor="start">Leads + Subscribers</text>\n<text class="a-pm" x="448" y="172" font-size="13" text-anchor="start">capture endpoints</text>\n<text class="mut" x="448" y="192" font-size="12.5" text-anchor="start">store + set status</text>\n<g transform="rotate(-0.4 575 352)"><rect class="bx pm" x="430" y="300" width="290" height="104" rx="10"/></g>\n<text class="t" x="448" y="331" font-size="19" text-anchor="start">Auth</text>\n<text class="a-pm" x="448" y="352" font-size="13" text-anchor="start">secured</text>\n<text class="mut" x="448" y="372" font-size="12.5" text-anchor="start">bcrypt · login-attempt throttle</text>\n<text class="mut" x="448" y="388" font-size="12.5" text-anchor="start">token sessions</text>\n<g transform="rotate(0.4 575 532)"><rect class="bx pm" x="430" y="480" width="290" height="104" rx="10"/></g>\n<text class="t" x="448" y="511" font-size="19" text-anchor="start">Admin API</text>\n<text class="a-pm" x="448" y="532" font-size="13" text-anchor="start">authenticated</text>\n<text class="mut" x="448" y="552" font-size="12.5" text-anchor="start">read / manage leads</text>\n<text class="mut" x="448" y="568" font-size="12.5" text-anchor="start">subscribers · content</text>\n<g><rect class="bx ext" x="800" y="150" width="270" height="88" rx="10"/></g>\n<text class="a-ext" x="820" y="178" font-size="13.5" text-anchor="start">WordPress</text>\n<text class="mut" x="820" y="198" font-size="12" text-anchor="start">headless blog</text>\n<text class="mut" x="820" y="218" font-size="12" text-anchor="start">read by public site</text>\n<path class="flow" d="M310,202 L430,172" marker-end="url(#ah)"/>\n<text class="mut" x="370.0" y="181.0" font-size="12" text-anchor="middle">submit</text>\n<path class="flow" d="M280,150 C280,86 905,86 905,150" marker-end="url(#ah)"/>\n<text class="mut" x="592" y="78" font-size="12" text-anchor="middle">blog · REST</text>\n<path class="flow" d="M310,462 L430,352" marker-end="url(#ah)"/>\n<text class="mut" x="370.0" y="401.0" font-size="12" text-anchor="middle">login</text>\n<path class="flow" d="M575,404 L575,480" marker-end="url(#ah)"/>\n<text class="mut" x="645.0" y="446.0" font-size="12" text-anchor="start">session</text>\n<path class="flow" d="M185,514 Q308,514 430,532" marker-end="url(#ah)"/>\n<text class="mut" x="307.5" y="517.0" font-size="12" text-anchor="middle">manage</text>\n<g><rect class="bx abm" x="380" y="650" width="700" height="120" rx="10"/></g>\n<text class="t" x="402" y="684" font-size="18" text-anchor="start">MySQL</text>\n<text class="mut" x="402" y="708" font-size="13" text-anchor="start">leads · subscribers · admin_users</text>\n<text class="mut" x="402" y="728" font-size="13" text-anchor="start">auth_tokens · login_attempts</text>\n<path class="flow" d="M575,584 L575,650" marker-end="url(#ah)"/>\n<text class="mut" x="641.0" y="617.0" font-size="12" text-anchor="start">persist</text>\n</svg>',
      ],
    ],
  },
  abmtool: {
    name: "Kalungi ABM Tool",
    role: ["Technical Lead y Desarrollador Principal", "Technical Lead &amp; Lead Developer"],
    when: "2025 - Present",
    summary: [
      "Plataforma interna full-stack de inteligencia ABM: calificación de empresas, extracción de contactos de LinkedIn y enriquecimiento con IA, análisis de TAM y bases de títulos, en un solo dashboard autenticado.",
      "Internal full-stack ABM intelligence platform: company qualification, LinkedIn contact extraction and AI enrichment, TAM analysis, and title databases, in one authenticated dashboard.",
    ],
    team: [
      "Líder técnico de un equipo pequeño de dos personas. Fui dueño de la arquitectura y construí la mayor parte de la plataforma (API, pipelines y frontend).",
      "Technical lead of a small two-person team. I owned the architecture and built most of the platform (API, pipelines, and frontend).",
    ],
    over: [
      "Una plataforma interna para el equipo de ABM de Kalungi que reúne todo el flujo de prospección en una sola app autenticada: convierte documentos de ICP en bases de títulos rankeadas y queries de LinkedIn, califica empresas con IA, extrae y enriquece contactos desde LinkedIn Sales Navigator, sincroniza con HubSpot y corre análisis de TAM sobre datos públicos de empleo. Lideré la arquitectura y construí la mayor parte de la plataforma como líder técnico de un equipo pequeño.",
      "An internal platform for the Kalungi ABM team that bundles the whole prospecting workflow into one authenticated app: turn ICP documents into ranked job-title databases and LinkedIn queries, qualify companies with AI, extract and enrich contacts from LinkedIn Sales Navigator, sync to HubSpot, and run Total Addressable Market analysis over public labor data. I led the architecture and built most of the platform as the technical lead of a small team.",
    ],
    problem: [
      "La prospección ABM estaba repartida entre LinkedIn, hojas de cálculo y scripts sueltos: los analistas calificaban empresas, extraían contactos y armaban listas de títulos a mano, por cliente, sin una fuente de verdad compartida. Era lento, difícil de auditar y no escalaba entre clientes.",
      "ABM prospecting was spread across LinkedIn, spreadsheets, and one-off scripts: analysts qualified companies, pulled contacts, and built title lists by hand, per client, with no shared source of truth. It was slow, hard to audit, and did not scale across engagements.",
    ],
    did: [
      "Diseñé y construí un backend en FastAPI que sirve una SPA en React + TypeScript como un solo desplegable, con auth JWT y roles (admin / user / viewer) y workspaces multi-cuenta. Por detrás, pipelines en Python califican empresas (scrape de LinkedIn, luego búsqueda web y de noticias, luego un veredicto y score con GPT), extraen contactos de Sales Navigator deduplicados por un id estable de LinkedIn, y los enriquecen con una cadena de fallback de varias etapas antes de puntuar el encaje de persona. Integra OpenAI y Claude, HubSpot, Apollo, Serper y Google Sheets/Docs, y una herramienta de TAM que mapea un ICP a códigos NAICS y SOC y une datos de BLS y del Censo de EE. UU. en un dashboard interactivo. Corre en Railway.",
      "I designed and built a FastAPI backend that serves a React + TypeScript SPA as a single deployable, with JWT auth and roles (admin / user / viewer) and multi-account workspaces. Behind it, Python pipelines qualify companies (LinkedIn scrape, then web and news search, then a GPT verdict and score), extract contacts from Sales Navigator deduped by a stable LinkedIn id, and enrich them through a multi-stage fallback chain before scoring persona fit. It integrates OpenAI and Claude, HubSpot, Apollo, Serper and Google Sheets/Docs, and a TAM tool that maps an ICP to NAICS and SOC codes and joins BLS and US Census data into an interactive dashboard. It runs on Railway.",
    ],
    results: [
      ["En producción en Railway y usada a diario por el equipo de ABM de Kalungi.", "In production on Railway and used day to day by the Kalungi ABM team."],
      [
        "Consolidó la investigación de títulos, la calificación de empresas, la extracción de contactos y el TAM en un dashboard autenticado.",
        "Consolidated title research, company qualification, contact extraction and TAM into one authenticated dashboard.",
      ],
      [
        "Calificación y enriquecimiento con IA a escala entre LinkedIn y HubSpot, con seguridad de rate por cuenta.",
        "AI qualification and enrichment across LinkedIn and HubSpot at scale, with per-account rate safety.",
      ],
      [
        "El análisis de empresas corre hasta 20 empresas en paralelo detrás de un semáforo de workers.",
        "Company analysis runs up to 20 companies concurrently behind a worker semaphore.",
      ],
    ],
    dec: [
      [
        ["Un solo desplegable: la API sirve la SPA compilada", "One deployable: the API serves the built SPA"],
        [
          "En vez de hostear la app React y la API por separado, el backend FastAPI sirve el frontend compilado, así hay un solo servicio, un solo origen y una sola frontera de auth. Un build Docker multi-etapa compila la SPA y la copia dentro de la imagen de Python; el deploy es un git push a Railway. Menos piezas móviles para operar con un equipo pequeño.",
          "Instead of hosting the React app and the API separately, the FastAPI backend serves the built frontend, so there is a single service, a single origin, and one auth boundary. A Docker multi-stage build compiles the SPA and copies it into the Python image; deploy is a git push to Railway. Fewer moving parts for a small team to run.",
        ],
      ],
      [
        ["Una referencia verificada como fuente de verdad para LinkedIn", "A verified reference as the source of truth for LinkedIn"],
        [
          'Sales Navigator no tiene API oficial, así que su comportamiento es de ingeniería inversa y frágil. Fijé una referencia probada (un notebook que funciona) e hice que el código de construcción de requests la replique exactamente: el user-agent real de cada cuenta emparejado con sus propias cookies (un UA genérico dispara throttling 429 duro), y paginación guiada por el conteo total, no por "una página corta significa que terminó". Desviarse de la referencia es lo que rompe.',
          'Sales Navigator has no official API, so its behavior is reverse-engineered and fragile. I pinned a proven reference (a working notebook) and made the request-building code mirror it exactly: each account\'s real user-agent paired with its own cookies (a generic UA triggers hard 429 throttling), and pagination driven by the total count, not by "a short page means done". Deviating from the reference is what breaks.',
        ],
      ],
      [
        ["Pre-segmentar queries al techo de 1.000 resultados", "Pre-segment queries to the 1,000-result ceiling"],
        [
          "Sales Navigator solo entrega los primeros 1.000 resultados de cualquier búsqueda (los offsets más allá vuelven vacíos). En vez de perder datos en silencio, la herramienta trata 1.000 como techo duro y la UI marca cualquier query que haya que dividir, para que una búsqueda siempre se parta en slices que devuelven resultados completos.",
          "Sales Navigator only serves the first 1,000 results of any search (offsets beyond that come back empty). Rather than silently lose data, the tool treats 1,000 as a hard ceiling and the UI flags any query that needs splitting, so a search is always broken into slices that each return complete results.",
        ],
      ],
      [
        ["Una cadena de fallback de varias etapas para enriquecer contactos", "A multi-stage fallback chain for contact enrichment"],
        [
          "Ninguna fuente sola devuelve de forma confiable el título y la empresa de un contacto, así que el enriquecimiento prueba varias en orden (Apollo, luego un scrape del perfil de LinkedIn, luego recuperación con LLM, luego un fallback de foto) y se detiene apenas tiene lo suficiente. El scrape lee el endpoint de perfil que realmente trae título y empresa; apoyarse solo en el endpoint obvio de posiciones dejaba esos campos vacíos en la gran mayoría de contactos.",
          "No single source reliably returns a contact's title and company, so enrichment tries several in order (Apollo, then a LinkedIn profile scrape, then LLM recovery, then a photo fallback) and stops as soon as it has enough. The scrape reads the profile endpoint that actually carries title and company; relying on the obvious positions endpoint alone had left those fields blank for the large majority of contacts.",
        ],
      ],
      [
        ["Guardas alrededor de pipelines de IA de larga duración", "Guardrails around long-running AI pipelines"],
        [
          "El trabajo pesado corre como workers in-process detrás de un semáforo de concurrencia, cada cliente de IA tiene un timeout explícito, y el pool de conexiones a la base está afinado (chequeos de liveness, reciclado, tamaño generoso) para que los jobs de fondo no lo agoten y cuelguen el login. Un deploy reinicia el servidor, así que un handler de arranque resetea los estados en vuelo que quedaron colgados en vez de dejar corridas trabadas.",
          "The heavy work runs as in-process workers behind a concurrency semaphore, every AI client has an explicit timeout, and the database connection pool is tuned (liveness checks, recycling, generous size) so background jobs cannot exhaust it and hang login. A deploy restarts the server, so a startup handler resets any stale in-flight statuses instead of leaving runs wedged.",
        ],
      ],
    ],
    chal: [
      [
        ["Un bug de costo de IA descontrolado escondido en un loop de auto-import", "A runaway AI-cost bug hiding in an auto-import loop"],
        [
          "Un ciclo de auto-import corría más o menos cada minuto y, sin un guarda, re-puntuaba cada contacto con una llamada a OpenAI en cada pasada, para siempre, quemando dinero en silencio y agotando threads. Lo corregí para que el worker de enriquecimiento solo toque contactos que no estén ya listos y retorne de inmediato (sin llamadas de IA) cuando no hay nada que hacer, y solo arranque cuando de verdad hay trabajo.",
          "An auto-import cycle ran about once a minute and, without a guard, re-scored every contact with an OpenAI call on each pass, forever, quietly burning money and exhausting threads. I fixed it so the enrichment worker only touches contacts that are not already done and returns immediately (no AI calls) when there is nothing to do, and only starts when work actually exists.",
        ],
      ],
      [
        ["Jobs largos en un servidor que reinicia en cada deploy", "Long-running jobs on a server that restarts on every deploy"],
        [
          "Los análisis de segmentos y los scrapes corren por minutos como threads in-process, pero un deploy reinicia el servidor y los mata. Hice las corridas resilientes: un handler de arranque resetea estados colgados (running a error, queued a pending) para que nada quede trabado, los workers hacen commit antes de llamadas de red lentas para liberar su conexión, y timeouts de IA explícitos evitan que una sola llamada colgada congele un worker al 40%.",
          "Segment analyses and scrapes run for minutes as in-process threads, but a deploy restarts the server and kills them. I made runs resilient: a startup handler resets stale statuses (running to error, queued to pending) so nothing stays wedged, workers commit before slow network calls to release their DB connection, and explicit AI timeouts stop a single hung call from freezing a worker at 40%.",
        ],
      ],
      [
        ["Mantenerse bajo los límites de LinkedIn entre cuentas", "Staying under LinkedIn rate limits across accounts"],
        [
          "Scrapear a volumen hace que una cuenta sea throttled o bloqueada rápido. La herramienta empareja cada request con el user-agent y las cookies reales de la cuenta, se autorregula (una pausa larga cada 99 requests, interrumpible para cancelaciones) y aplica un cap diario por cuenta que es global entre workspaces, rotando entre cuentas y haciendo backoff en 429 en vez de saltarse trabajo en silencio.",
          "Scraping at volume gets an account throttled or blocked fast. The tool pairs each request with the account's real user-agent and cookies, paces itself (a long pause every 99 requests, interruptible for cancels), and enforces a per-account daily cap that is global across workspaces, round-robining across accounts and backing off on 429 instead of silently skipping work.",
        ],
      ],
      [
        ["Repo compartido, dos desarrolladores, disciplina de cero downtime", "Shared repo, two developers, zero-downtime discipline"],
        [
          "Con dos personas empujando al mismo repo que auto-despliega en cada push, un push descuidado podía reiniciar el servidor a mitad de una corrida o pisar a un compañero. Forzamos pull-and-rebase antes de cada push con un pre-push hook versionado que bloquea el push cuando la rama está detrás de main, y la regla es nunca pushear con una corrida activa sin avisar antes.",
          "With two of us pushing to the same repo that auto-deploys on every push, a careless push could restart the server mid-run or clobber a teammate. We enforce pull-and-rebase before every push with a versioned pre-push hook that blocks pushing when the branch is behind main, and the rule is never to push while a run is active without warning first.",
        ],
      ],
    ],
    hl: [
      [
        "Full-stack: backend FastAPI que sirve una SPA React + TypeScript como un solo desplegable",
        "Full-stack: FastAPI backend serving a React + TypeScript SPA as one deployable",
      ],
      ["5 herramientas de ABM en un dashboard autenticado, con roles y workspaces", "5 ABM tools in one authenticated dashboard, with roles and workspaces"],
      ["Calificación de empresas y enriquecimiento de contactos con IA (OpenAI / Claude)", "AI company qualification + contact enrichment (OpenAI / Claude)"],
      [
        "Integraciones con LinkedIn Sales Navigator, HubSpot, Apollo, Serper y Google",
        "LinkedIn Sales Navigator, HubSpot, Apollo, Serper and Google integrations",
      ],
      ["Concurrencia y guardas de costo para pipelines de IA de larga duración", "Concurrency and cost-safety guardrails for long-running AI pipelines"],
    ],
    stack: [
      "Python 3.12",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "React 18",
      "TypeScript",
      "Vite",
      "Tailwind",
      "OpenAI",
      "Anthropic",
      "JWT",
      "Docker",
      "Railway",
    ],
    links: [],
    m: [
      [
        ["5", "5"],
        ["herramientas de ABM en una plataforma", "ABM tools in one platform"],
      ],
      [
        ["20", "20"],
        ["empresas analizadas en paralelo", "companies analyzed in parallel"],
      ],
    ],
    g: [
      ["/img/how-market.jpg", ["Tamaño del mercado, con datos ficticios", "Market sizing, with fictional data"]],
      ["/img/how-scoring.jpg", ["Calificación de una empresa", "Company qualification"]],
      ["/img/how-contacts.jpg", ["Contactos por cuenta", "Contacts per account"]],
      ["/img/how-hubspot.jpg", ["Mapeo de campos con HubSpot", "HubSpot field mapping"]],
    ],
    d: [
      [
        ["Diagrama de contenedores", "Container diagram"],
        '<svg viewBox="-40 -80 1120 1030" role="img" aria-label="Kalungi ABM Tool container diagram: analysts and admins use a React SPA served by a FastAPI backend that runs Python ABM pipelines over PostgreSQL, calling external AI and data services, deployed on Railway">\n<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0.5,0.8 L9,5 L0.5,9.2" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>\n<text class="h" x="40" y="44" font-size="23" text-anchor="start">Kalungi ABM Tool: container diagram</text>\n<text class="mut" x="42" y="70" font-size="13.5" text-anchor="start">C4 level 2 · one deployable (FastAPI serves the SPA) + Python pipelines + external services</text>\n<circle class="actor" cx="470" cy="112" r="11"/>\n<line class="actor" x1="470" y1="123" x2="470" y2="142"/>\n<path class="actor" d="M454,146 q16,-22 32,0"/>\n<text class="a-ext" x="470" y="168" font-size="13" text-anchor="middle">ABM analyst</text>\n<circle class="actor" cx="650" cy="112" r="11"/>\n<line class="actor" x1="650" y1="123" x2="650" y2="142"/>\n<path class="actor" d="M634,146 q16,-22 32,0"/>\n<text class="a-ext" x="650" y="168" font-size="13" text-anchor="middle">Admin</text>\n<g transform="rotate(-0.5 520 244)"><rect class="bx dev" x="360" y="192" width="320" height="104" rx="10"/></g>\n<text class="t" x="378" y="223" font-size="19" text-anchor="start">React SPA</text>\n<text class="a-dev" x="378" y="244" font-size="13" text-anchor="start">Vite · TypeScript · Tailwind</text>\n<text class="mut" x="378" y="264" font-size="12.5" text-anchor="start">one authenticated dashboard</text>\n<text class="mut" x="378" y="280" font-size="12.5" text-anchor="start">roles: admin / user / viewer</text>\n<path class="flow" d="M470,172 L470,192" marker-end="url(#ah)"/>\n<path class="flow" d="M650,172 L650,192" marker-end="url(#ah)"/>\n<g transform="rotate(0.4 520 392)"><rect class="bx pm" x="340" y="330" width="360" height="124" rx="10"/></g>\n<text class="t" x="358" y="361" font-size="19" text-anchor="start">FastAPI backend</text>\n<text class="a-pm" x="358" y="382" font-size="13" text-anchor="start">JWT auth · roles · workspaces</text>\n<text class="mut" x="358" y="402" font-size="12.5" text-anchor="start">serves the built SPA</text>\n<text class="mut" x="358" y="418" font-size="12.5" text-anchor="start">REST API + background workers</text>\n<path class="flow" d="M520,296 L520,330" marker-end="url(#ah)"/>\n<text class="mut" x="520" y="318" font-size="12" text-anchor="middle">HTTPS · JWT</text>\n<g transform="rotate(-0.5 175 395)"><rect class="bx dev" x="40" y="336" width="270" height="118" rx="10"/></g>\n<text class="t" x="58" y="367" font-size="19" text-anchor="start">ABM pipelines</text>\n<text class="a-dev" x="58" y="388" font-size="13" text-anchor="start">in-process workers</text>\n<text class="mut" x="58" y="408" font-size="12.5" text-anchor="start">abm_tool · abm_segments</text>\n<text class="mut" x="58" y="424" font-size="12.5" text-anchor="start">company_intel · tam_tool</text>\n<text class="mut" x="58" y="440" font-size="12.5" text-anchor="start">semaphore + AI timeouts</text>\n<path class="flow" d="M340,392 L312,395" marker-end="url(#ah)"/>\n<text class="mut" x="326" y="384" font-size="12" text-anchor="middle">runs</text>\n<g transform="rotate(0.5 530 618)"><rect class="bx abm" x="380" y="560" width="300" height="116" rx="10"/></g>\n<text class="t" x="398" y="591" font-size="19" text-anchor="start">PostgreSQL</text>\n<text class="a-abm" x="398" y="612" font-size="13" text-anchor="start">SQLAlchemy</text>\n<text class="mut" x="398" y="632" font-size="12.5" text-anchor="start">segments, companies,</text>\n<text class="mut" x="398" y="648" font-size="12.5" text-anchor="start">contacts, usage / caps</text>\n<path class="flow" d="M520,454 L520,560" marker-end="url(#ah)"/>\n<text class="mut" x="520" y="512" font-size="12" text-anchor="middle">SQL</text>\n<path class="flow" d="M175,454 Q302,454 430,560" marker-end="url(#ah)"/>\n<g><rect class="bx ext" x="770" y="180" width="270" height="58" rx="10"/></g>\n<text class="a-ext" x="790" y="206" font-size="13.5" text-anchor="start">AI models</text>\n<text class="mut" x="790" y="225" font-size="11.5" text-anchor="start">OpenAI · Claude</text>\n<path class="flow" d="M700,392 Q735,392 770,209" marker-end="url(#ah)"/>\n<g><rect class="bx ext" x="770" y="252" width="270" height="58" rx="10"/></g>\n<text class="a-ext" x="790" y="278" font-size="13.5" text-anchor="start">LinkedIn</text>\n<text class="mut" x="790" y="297" font-size="11.5" text-anchor="start">Sales Navigator · Voyager</text>\n<path class="flow" d="M700,392 Q735,392 770,281" marker-end="url(#ah)"/>\n<g><rect class="bx ext" x="770" y="324" width="270" height="58" rx="10"/></g>\n<text class="a-ext" x="790" y="350" font-size="13.5" text-anchor="start">HubSpot · Apollo</text>\n<text class="mut" x="790" y="369" font-size="11.5" text-anchor="start">Serper (web + news)</text>\n<path class="flow" d="M700,392 Q735,392 770,353" marker-end="url(#ah)"/>\n<g><rect class="bx ext" x="770" y="396" width="270" height="58" rx="10"/></g>\n<text class="a-ext" x="790" y="422" font-size="13.5" text-anchor="start">Google</text>\n<text class="mut" x="790" y="441" font-size="11.5" text-anchor="start">Sheets / Docs export</text>\n<path class="flow" d="M700,392 Q735,392 770,425" marker-end="url(#ah)"/>\n<g><rect class="bx ext" x="770" y="468" width="270" height="58" rx="10"/></g>\n<text class="a-ext" x="790" y="494" font-size="13.5" text-anchor="start">Public data</text>\n<text class="mut" x="790" y="513" font-size="11.5" text-anchor="start">BLS OES · US Census</text>\n<path class="flow" d="M700,392 Q735,392 770,497" marker-end="url(#ah)"/>\n<text class="t" x="40" y="726" font-size="17" text-anchor="start">CI / CD</text>\n<g><rect class="bx ext" x="40" y="742" width="200" height="56" rx="10"/></g>\n<text class="a-ext" x="58" y="768" font-size="13" text-anchor="start">git push main</text>\n<text class="mut" x="58" y="786" font-size="11" text-anchor="start">shared repo · rebase</text>\n<g><rect class="bx ext" x="300" y="742" width="240" height="56" rx="10"/></g>\n<text class="a-ext" x="318" y="768" font-size="13" text-anchor="start">Railway build</text>\n<text class="mut" x="318" y="786" font-size="11" text-anchor="start">Docker multi-stage</text>\n<g><rect class="bx ext" x="600" y="742" width="240" height="56" rx="10"/></g>\n<text class="a-ext" x="618" y="768" font-size="13" text-anchor="start">deploy</text>\n<text class="mut" x="618" y="786" font-size="11" text-anchor="start">/api/health · SHA check</text>\n<path class="flow" d="M240,770 L300,770" marker-end="url(#ah)"/>\n<path class="flow" d="M540,770 L600,770" marker-end="url(#ah)"/>\n<text class="legend" x="900" y="732" font-size="13" text-anchor="start">Legend</text>\n<rect class="bx dev" x="900" y="742" width="20" height="14" rx="3"/>\n<text class="legend" x="928" y="754" font-size="12" text-anchor="start">frontend / pipelines</text>\n<rect class="bx pm" x="900" y="764" width="20" height="14" rx="3"/>\n<text class="legend" x="928" y="776" font-size="12" text-anchor="start">backend / API</text>\n<rect class="bx abm" x="900" y="786" width="20" height="14" rx="3"/>\n<text class="legend" x="928" y="798" font-size="12" text-anchor="start">data store</text>\n<rect class="bx ext" x="900" y="808" width="20" height="14" rx="3"/>\n<text class="legend" x="928" y="820" font-size="12" text-anchor="start">external / CI-CD</text>\n</svg>',
      ],
      [
        ["El pipeline de Segments", "The Segments pipeline"],
        '<svg viewBox="-40 -80 1190 1150" role="img" aria-label="ABM Segments pipeline: the orchestrator qualifies each company via LinkedIn, web and news search and an AI verdict, then extracts and enriches contacts and syncs to HubSpot, persisting to PostgreSQL">\n<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0.5,0.8 L9,5 L0.5,9.2" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>\n<text class="h" x="40" y="44" font-size="22" text-anchor="start">Kalungi ABM Tool: the Segments pipeline (component diagram)</text>\n<text class="mut" x="42" y="70" font-size="13.5" text-anchor="start">C4 level 3 · company qualification + contact extraction and enrichment</text>\n<g transform="rotate(-0.4 490 146)"><rect class="bx dev" x="340" y="90" width="300" height="112" rx="10"/></g>\n<text class="t" x="358" y="121" font-size="19" text-anchor="start">Segment page</text>\n<text class="a-dev" x="358" y="142" font-size="13" text-anchor="start">React · authFetch</text>\n<text class="mut" x="358" y="162" font-size="12.5" text-anchor="start">add companies, watch status</text>\n<g transform="rotate(0.4 490 282)"><rect class="bx pm" x="340" y="226" width="300" height="112" rx="10"/></g>\n<text class="t" x="358" y="257" font-size="19" text-anchor="start">Orchestrator</text>\n<text class="a-pm" x="358" y="278" font-size="13" text-anchor="start">status machine</text>\n<text class="mut" x="358" y="298" font-size="12.5" text-anchor="start">worker semaphore (up to 20)</text>\n<text class="mut" x="358" y="314" font-size="12.5" text-anchor="start">pending -> running -> done</text>\n<g transform="rotate(-0.4 490 418)"><rect class="bx pm" x="340" y="362" width="300" height="112" rx="10"/></g>\n<text class="t" x="358" y="393" font-size="19" text-anchor="start">Company qualifier</text>\n<text class="a-pm" x="358" y="414" font-size="13" text-anchor="start">AI verdict + score</text>\n<text class="mut" x="358" y="434" font-size="12.5" text-anchor="start">qualified / not / unclear</text>\n<text class="mut" x="358" y="450" font-size="12.5" text-anchor="start">+ manual override</text>\n<g transform="rotate(0.4 490 554)"><rect class="bx pm" x="340" y="498" width="300" height="112" rx="10"/></g>\n<text class="t" x="358" y="529" font-size="19" text-anchor="start">Contact extractor</text>\n<text class="a-pm" x="358" y="550" font-size="13" text-anchor="start">Sales Nav lead search</text>\n<text class="mut" x="358" y="570" font-size="12.5" text-anchor="start">dedup by stable id</text>\n<text class="mut" x="358" y="586" font-size="12.5" text-anchor="start"><=1000-result slices</text>\n<g transform="rotate(-0.4 490 690)"><rect class="bx pm" x="340" y="634" width="300" height="112" rx="10"/></g>\n<text class="t" x="358" y="665" font-size="19" text-anchor="start">Contact enricher</text>\n<text class="a-pm" x="358" y="686" font-size="13" text-anchor="start">title + persona score</text>\n<text class="mut" x="358" y="706" font-size="12.5" text-anchor="start">fallback chain</text>\n<text class="mut" x="358" y="722" font-size="12.5" text-anchor="start">daily caps per account</text>\n<g><rect class="bx ext" x="740" y="362" width="340" height="112" rx="10"/></g>\n<text class="t" x="758" y="393" font-size="19" text-anchor="start">Signals + AI</text>\n<text class="mut" x="758" y="414" font-size="12.5" text-anchor="start">LinkedIn scrape · Serper web + news</text>\n<text class="mut" x="758" y="430" font-size="12.5" text-anchor="start">web scrape -> OpenAI / Claude</text>\n<g><rect class="bx ext" x="740" y="498" width="340" height="112" rx="10"/></g>\n<text class="t" x="758" y="529" font-size="19" text-anchor="start">LinkedIn Sales Navigator</text>\n<text class="mut" x="758" y="550" font-size="12.5" text-anchor="start">lead search API</text>\n<text class="mut" x="758" y="566" font-size="12.5" text-anchor="start">identity = stable member id</text>\n<g><rect class="bx ext" x="740" y="634" width="340" height="112" rx="10"/></g>\n<text class="t" x="758" y="665" font-size="19" text-anchor="start">Enrichment + sync</text>\n<text class="mut" x="758" y="686" font-size="12.5" text-anchor="start">Apollo -> LinkedIn -> LLM -> photo</text>\n<text class="mut" x="758" y="702" font-size="12.5" text-anchor="start">OpenAI persona · HubSpot sync</text>\n<path class="flow" d="M490,202 L490,226" marker-end="url(#ah)"/>\n<text class="mut" x="562.0" y="218.0" font-size="12" text-anchor="start">queue</text>\n<path class="flow" d="M490,338 L490,362" marker-end="url(#ah)"/>\n<text class="mut" x="562.0" y="354.0" font-size="12" text-anchor="start">per company</text>\n<path class="flow" d="M490,474 L490,498" marker-end="url(#ah)"/>\n<text class="mut" x="562.0" y="490.0" font-size="12" text-anchor="start">qualified</text>\n<path class="flow" d="M490,610 L490,634" marker-end="url(#ah)"/>\n<text class="mut" x="562.0" y="626.0" font-size="12" text-anchor="start">enrich</text>\n<path class="flow" d="M640,418 L740,418" marker-end="url(#ah)"/>\n<text class="mut" x="690.0" y="409.0" font-size="12" text-anchor="middle">gather + score</text>\n<path class="flow" d="M640,554 L740,554" marker-end="url(#ah)"/>\n<text class="mut" x="690.0" y="545.0" font-size="12" text-anchor="middle">Sales Nav</text>\n<path class="flow" d="M640,690 L740,690" marker-end="url(#ah)"/>\n<text class="mut" x="690.0" y="681.0" font-size="12" text-anchor="middle">enrich + sync</text>\n<g><rect class="bx abm" x="200" y="828" width="760" height="120" rx="10"/></g>\n<text class="t" x="222" y="862" font-size="18" text-anchor="start">PostgreSQL</text>\n<text class="mut" x="222" y="886" font-size="13" text-anchor="start">segments · companies · contacts</text>\n<text class="mut" x="222" y="906" font-size="13" text-anchor="start">usage / caps (per-account daily limits)</text>\n<path class="flow" d="M490,746 L490,828" marker-end="url(#ah)"/>\n<text class="mut" x="554.0" y="787.0" font-size="12" text-anchor="start">persist</text>\n</svg>',
      ],
    ],
  },
  acopio: {
    name: "Acopio Venezuela",
    role: ["Creator y Full-Stack Developer", "Creator &amp; Full-Stack Developer"],
    when: "Jun 2025 - Present",
    summary: [
      "Una plataforma para gestionar centros de acopio humanitario: donaciones, inventario en vivo, envíos y dashboards por rol, en producción.",
      "A platform to run humanitarian collection centers: donations, live inventory, shipments and role-based dashboards, in production.",
    ],
    team: [
      "Proyecto en solitario. Lo llevé de punta a punta: producto, modelo de datos, la app Next.js, cada API, auth y roles, y el despliegue en Railway.",
      "Solo project. I owned it end to end: product, data model, the Next.js app, every API, auth and roles, and the Railway deployment.",
    ],
    over: [
      "Acopio Venezuela es una plataforma para gestionar centros de acopio humanitario. Registra donaciones, consumo interno, envíos y un inventario en vivo por centro, con una página pública para cada centro y dashboards por rol para los equipos. La diseñé y construí de punta a punta sobre Next.js 16 y PostgreSQL, y corre en producción en Railway.",
      "Acopio Venezuela is a platform for running humanitarian collection centers. It tracks donations, internal consumption, shipments and a live inventory per center, with a public page for each center and role-based dashboards for the teams. I designed and built it end to end on Next.js 16 and PostgreSQL, and it runs in production on Railway.",
    ],
    problem: [
      "Los centros de acopio llevaban donaciones, stock y envíos entre hojas de cálculo y chats. No había un inventario compartido y confiable, ni una presencia pública clara para cada centro, ni una forma segura de que voluntarios y coordinadores ayudaran sin exponerlo todo a todos.",
      "Collection centers were tracking donations, stock and shipments across spreadsheets and chats. There was no shared, reliable inventory, no clean public presence for each center, and no safe way to let volunteers and coordinators help without exposing everything to everyone.",
    ],
    did: [
      "Construí una sola app Next.js con un lado público (una homepage, una página por centro con su ubicación en un mapa, y registro abierto de centros y voluntarios) y un lado protegido (dashboards, donaciones, envíos, consumo interno y un portal de administración). Cada escritura pasa por una API REST que autoriza por rol y mantiene un inventario por centro dentro de transacciones de base de datos: las donaciones suman stock, los envíos y el consumo interno lo restan. Las fotos van a Cloudinary, los mapas usan Leaflet y los dashboards usan Recharts.",
      "I built a single Next.js app with a public side (a homepage, a page per center with its location on a map, and open registration for centers and volunteers) and a protected side (dashboards, donations, shipments, internal consumption and an admin portal). Every write goes through a REST API that authorizes by role and keeps a running inventory per center inside database transactions: donations add stock, shipments and internal consumption subtract it. Photos go to Cloudinary, maps use Leaflet, and dashboards use Recharts.",
    ],
    results: [
      [
        "En producción en Railway (app más PostgreSQL), con una página pública para cada centro de acopio.",
        "Live in production on Railway (app plus PostgreSQL), with a public page for each collection center.",
      ],
      [
        "Catálogo cargado de 93 productos en 12 categorías, listo para que los centros empiecen a registrar.",
        "Seeded catalog of 93 products across 12 categories, ready for real centers to start logging.",
      ],
      [
        "Un solo codebase cubre el sitio público, cinco dashboards por rol y una API REST completa.",
        "One codebase covers the public site, five role-based dashboards, and a full REST API.",
      ],
      [
        "Inventario, donaciones, envíos y consumo interno por centro, con exportación CSV y PDF.",
        "Inventory, donations, shipments and internal consumption tracked per center, with CSV and PDF export.",
      ],
    ],
    dec: [
      [
        ["Una sola app Next.js para el lado público y el protegido", "One Next.js app for the public and protected sides"],
        [
          "Mantuve las páginas públicas de los centros y los dashboards protegidos en una sola app Next.js usando route groups, así hay un solo codebase y un solo deploy en vez de un frontend y un backend separados. El trade-off es una superficie compartida, que contengo con un proxy de rutas que permite una lista explícita de rutas públicas y manda todo lo demás al login.",
          "I kept the public center pages and the protected dashboards in a single Next.js app using route groups, so there is one codebase and one deploy instead of a separate frontend and backend. The trade-off is a shared surface, which I contain with a route proxy that allows an explicit public path list and sends everything else to login.",
        ],
      ],
      [
        ["Una tabla de inventario acumulado en vez de sumar en cada lectura", "A running inventory table instead of summing on every read"],
        [
          "El stock vive en una fila de Inventario por centro y producto, actualizada con increment y decrement dentro de transacciones, en vez de recalcularlo sumando donaciones menos envíos y consumo en cada lectura. El trade-off es que cada escritura debe mantener el libro correcto, lo que garantizo con una transacción de Prisma, a cambio de lecturas rápidas y dashboards simples.",
          "Stock lives in an Inventario row per center and product, updated with increment and decrement inside transactions, rather than recomputed by summing donations minus shipments and consumption on every read. The trade-off is that each write must keep the ledger correct, which I guarantee with a Prisma transaction, in exchange for fast reads and simple dashboards.",
        ],
      ],
      [
        ["Autorización resuelta en el servidor, en un solo lugar", "Authorization resolved server-side, in one place"],
        [
          "Los roles no globales quedan forzados a su propio centro por un único helper (resolveCentroDestino), así un coordinador nunca puede escribir en otro centro ni editando el cuerpo de la petición. Confiar en el id de centro enviado por el cliente habría sido más simple pero inseguro; resolverlo en el servidor es seguro por defecto y sin desventaja real.",
          "Non-global roles are forced to their own center by a single helper (resolveCentroDestino), so a coordinator can never write to another center even by editing the request body. Trusting the client-supplied center id would have been simpler but unsafe; resolving it on the server is safe by default with no real downside.",
        ],
      ],
      [
        ["Emparejado de productos por IA, opcional y a prueba de fallos", "AI product matching kept optional and fail-safe"],
        [
          "El importador de CSV puede llamar a un LLM para mapear nombres libres de productos al catálogo, pero es opcional (la app funciona sin la key), con un prompt que prefiere dejar el match vacío antes que adivinar mal, y cada id que devuelve se valida contra el catálogo antes de usarlo. El trade-off es que algunos nombres quedan sin emparejar para que el usuario los corrija, que es el default seguro.",
          "The CSV importer can call an LLM to map free-text product names to the catalog, but it is optional (the app works without the key), prompted to leave a match empty rather than guess wrong, and every id it returns is validated against the catalog before use. The trade-off is that some names stay unmatched for the user to fix, which is the safe default.",
        ],
      ],
      [
        ["Prisma db push en vez de un historial de migraciones", "Prisma db push over a migration history"],
        [
          "El esquema evoluciona con prisma db push contra el Postgres de Railway en vez de un historial completo de migraciones. Para un proyecto en solitario esto itera más rápido; el trade-off es que aún no hay historial de migraciones, algo aceptable en esta etapa y que se puede agregar después.",
          "The schema evolves with prisma db push against Railway Postgres rather than a full migration log. For a solo project this iterates faster; the trade-off is no migration history yet, which is acceptable at this stage and can be added later.",
        ],
      ],
    ],
    chal: [
      [
        ["Mantener el inventario correcto ante fallos parciales", "Keeping inventory correct under partial failures"],
        [
          "Una sola donación escribe su fila, sus líneas de items y varias actualizaciones de inventario; si algún paso fallara a medias, el stock se desviaría. Envolví toda la operación en una transacción de Prisma para que sea todo o nada, y rechazo cantidades no positivas o no finitas de entrada para que una fila mala nunca reste stock en silencio.",
          "A single donation writes its row, its line items, and several inventory updates; if any step failed midway, stock would drift. I wrapped the whole operation in a Prisma transaction so it is all-or-nothing, and rejected non-positive or non-finite quantities up front so a bad row can never silently subtract stock.",
        ],
      ],
      [
        ["Dejar que voluntarios y coordinadores ayuden sin sobreexponer datos", "Letting volunteers and coordinators help without over-exposing data"],
        [
          "Modelé cinco roles y los aplico en cada API. Los voluntarios no tienen login (sin hash de contraseña), coordinadores y responsables quedan fijados a su propio centro, y los admins de país solo crean y editan dentro de sus países asignados. El alcance se resuelve en el servidor, no se confía en el cliente.",
          "I modeled five roles and enforce them on every API. Volunteers have no login at all (no password hash), coordinators and center leads are pinned to their own center, and country admins can only create and edit within their assigned countries. The scope is resolved on the server, not trusted from the client.",
        ],
      ],
      [
        ["Importar CSVs reales y desordenados", "Importing messy real-world CSVs"],
        [
          "Los exports de donaciones llegan con nombres de producto inconsistentes. El importador normaliza el texto, empareja contra el catálogo, opcionalmente consulta a un LLM para los casos difíciles (validando cada sugerencia), limita el lote a 2000 filas y muestra una vista previa antes de escribir nada en la base de datos.",
          "Donation exports arrive with inconsistent product names. The importer normalizes text, matches against the catalog, optionally asks an LLM for the hard cases (validating every suggestion), caps the batch at 2000 rows, and shows a preview before anything is written to the database.",
        ],
      ],
      [
        ["Una página pública por centro, de forma segura", "A public page per center, safely"],
        [
          "Cada centro tiene una página pública abierta con su ubicación en el mapa y su contacto, mientras todo lo operativo queda detrás de autenticación. Un proxy de rutas permite una lista explícita de rutas públicas y redirige todo lo demás al login, así la superficie pública es deliberada y no accidental.",
          "Each center has an open public page with its map location and contact, while everything operational stays behind authentication. A route proxy allows an explicit list of public paths and redirects everything else to login, so the public surface is deliberate rather than accidental.",
        ],
      ],
    ],
    hl: [
      [
        "Full-stack Next.js 16 (App Router) con Prisma y PostgreSQL, en producción en Railway.",
        "Full-stack Next.js 16 (App Router) with Prisma and PostgreSQL, live in production on Railway.",
      ],
      [
        "Inventario transaccional por centro: las donaciones suman, los envíos y el consumo restan.",
        "Transactional inventory per center: donations increment, shipments and consumption decrement.",
      ],
      [
        "Cinco roles (superadmin, admin de país, responsable, coordinador, voluntario) con escrituras scopeadas en el servidor.",
        "Five roles (superadmin, country admin, center lead, coordinator, volunteer) with writes scoped server-side.",
      ],
      [
        "Una página pública por centro con su ubicación en un mapa interactivo de Leaflet y registro abierto.",
        "A public page per center with its location on an interactive Leaflet map and open registration.",
      ],
      [
        "Importación masiva de donaciones por CSV con emparejado de productos asistido, opcionalmente, por un LLM.",
        "Bulk CSV donation import with product matching assisted, optionally, by an LLM.",
      ],
    ],
    stack: [
      "Next.js 16 (App Router)",
      "React 19",
      "TypeScript",
      "Prisma 5",
      "PostgreSQL",
      "NextAuth (JWT)",
      "Tailwind CSS v4",
      "Cloudinary",
      "Leaflet",
      "Recharts",
      "Railway",
    ],
    links: [{ label: "acopiovnzla-production.up.railway.app", href: "https://acopiovnzla-production.up.railway.app" }],
    m: [
      [
        ["Live", "Live"],
        ["en producción en Railway", "in production on Railway"],
      ],
      [
        ["5 roles", "5 roles"],
        ["scopeados por país + centro", "scoped by country + center"],
      ],
    ],
    g: [
      [
        "/img/cases/acopio-1.jpg",
        [
          "Dashboard global: vista de superadmin con filtros por país, ciudad, centro y categoría, y totales en vivo de todos los centros.",
          "Global dashboard: superadmin view with filters by country, city, center and category, and live totals across every center.",
        ],
      ],
      [
        "/img/cases/acopio-2.jpg",
        [
          "Analítica de inventario: distribución del stock por categoría y envíos por estado, hechos con Recharts.",
          "Inventory analytics: stock distribution by category and shipments by status, drawn with Recharts.",
        ],
      ],
      [
        "/img/cases/acopio-3.jpg",
        [
          "Registro de donaciones con búsqueda y filtros, más importación y exportación CSV. La importación empareja nombres libres de producto con el catálogo.",
          "Donations log with search and filters, plus CSV import and export. Import matches free-text product names to the catalog.",
        ],
      ],
      [
        "/img/cases/acopio-4.jpg",
        [
          "Página pública de un centro: donaciones, envíos y voluntarios en vivo, y lo recolectado por tipo de medida.",
          "Public page for a center: live donation, shipment and volunteer counts, and what has been collected by unit of measure.",
        ],
      ],
    ],
    d: [
      [
        ["Diagrama de contenedores", "Container diagram"],
        '<svg viewBox="-36 -64 1362 1008" role="img" aria-label="Acopio Venezuela container diagram: public visitors and team members use one Next.js app whose public pages and protected dashboards call a REST API that authorizes by role and persists to PostgreSQL, with NextAuth, Cloudinary, map tiles and an optional LLM, deployed on Railway">\n<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0.5,0.8 L9,5 L0.5,9.2" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>\n<text class="h" x="40" y="40" font-size="22" text-anchor="start">Acopio Venezuela: container diagram</text>\n<text class="mut" x="42" y="66" font-size="13" text-anchor="start">C4 level 2 · one Next.js app (public pages + protected dashboards + REST API) on PostgreSQL · deployed on Railway</text>\n<circle class="actor" cx="450" cy="86" r="11"/>\n<line class="actor" x1="450" y1="97" x2="450" y2="116"/>\n<path class="actor" d="M434,120 q16,-22 32,0"/>\n<text class="a-ext" x="450" y="142" font-size="13" text-anchor="middle">Public visitor</text>\n<circle class="actor" cx="810" cy="86" r="11"/>\n<line class="actor" x1="810" y1="97" x2="810" y2="116"/>\n<path class="actor" d="M794,120 q16,-22 32,0"/>\n<text class="a-ext" x="810" y="142" font-size="13" text-anchor="middle">Team member</text>\n<g transform="rotate(-0.5 450 226)"><rect class="bx dev" x="300" y="170" width="300" height="112" rx="10"/></g>\n<text class="t" x="318" y="201" font-size="19" text-anchor="start">Public pages</text>\n<text class="a-dev" x="318" y="222" font-size="13" text-anchor="start">Next.js · public</text>\n<text class="mut" x="318" y="242" font-size="12.5" text-anchor="start">homepage · center pages · map</text>\n<text class="mut" x="318" y="258" font-size="12.5" text-anchor="start">open registration</text>\n<g transform="rotate(0.5 810 226)"><rect class="bx dev" x="650" y="170" width="320" height="112" rx="10"/></g>\n<text class="t" x="668" y="201" font-size="19" text-anchor="start">Protected app</text>\n<text class="a-dev" x="668" y="222" font-size="13" text-anchor="start">Next.js · dashboards</text>\n<text class="mut" x="668" y="242" font-size="12.5" text-anchor="start">donations · shipments · consumption</text>\n<text class="mut" x="668" y="258" font-size="12.5" text-anchor="start">admin portal · catalog</text>\n<path class="flow" d="M450,140 L450,170" marker-end="url(#ah)"/>\n<path class="flow" d="M810,140 L810,170" marker-end="url(#ah)"/>\n<g transform="rotate(-0.4 165 430)"><rect class="bx pm" x="40" y="372" width="250" height="116" rx="10"/></g>\n<text class="t" x="58" y="403" font-size="19" text-anchor="start">Auth</text>\n<text class="a-pm" x="58" y="424" font-size="13" text-anchor="start">NextAuth · JWT</text>\n<text class="mut" x="58" y="444" font-size="12.5" text-anchor="start">credentials · bcrypt</text>\n<text class="mut" x="58" y="460" font-size="12.5" text-anchor="start">5 roles</text>\n<g transform="rotate(0.4 580 438)"><rect class="bx pm" x="380" y="372" width="400" height="132" rx="10"/></g>\n<text class="t" x="398" y="403" font-size="19" text-anchor="start">REST API</text>\n<text class="a-pm" x="398" y="424" font-size="13" text-anchor="start">Next.js route handlers</text>\n<text class="mut" x="398" y="444" font-size="12.5" text-anchor="start">authorize by role · scoped writes</text>\n<text class="mut" x="398" y="460" font-size="12.5" text-anchor="start">inventory in transactions</text>\n<path class="flow" d="M450,282 Q460,282 470,372" marker-end="url(#ah)"/>\n<text class="mut" x="430" y="330" font-size="12" text-anchor="middle">data</text>\n<path class="flow" d="M810,282 Q755,282 700,372" marker-end="url(#ah)"/>\n<text class="mut" x="760" y="330" font-size="12" text-anchor="middle">session · JWT</text>\n<path class="flow" d="M290,430 L380,438" marker-end="url(#ah)"/>\n<text class="mut" x="335.0" y="428.0" font-size="12" text-anchor="middle">verifies</text>\n<g transform="rotate(-0.5 580 696)"><rect class="bx abm" x="410" y="636" width="340" height="120" rx="10"/></g>\n<text class="t" x="428" y="667" font-size="19" text-anchor="start">PostgreSQL</text>\n<text class="a-abm" x="428" y="688" font-size="13" text-anchor="start">Prisma 5</text>\n<text class="mut" x="428" y="708" font-size="12.5" text-anchor="start">centers · users · products</text>\n<text class="mut" x="428" y="724" font-size="12.5" text-anchor="start">donations · shipments · inventory</text>\n<path class="flow" d="M580,504 L580,636" marker-end="url(#ah)"/>\n<text class="mut" x="650" y="575" font-size="12" text-anchor="start">SQL · Prisma</text>\n<g><rect class="bx ext" x="1000" y="170" width="260" height="74" rx="10"/></g>\n<text class="a-ext" x="1018" y="200" font-size="13.5" text-anchor="start">Map tiles (OSM)</text>\n<text class="mut" x="1018" y="222" font-size="12" text-anchor="start">Leaflet basemap</text>\n<g><rect class="bx ext" x="1000" y="384" width="260" height="74" rx="10"/></g>\n<text class="a-ext" x="1018" y="414" font-size="13.5" text-anchor="start">Cloudinary</text>\n<text class="mut" x="1018" y="436" font-size="12" text-anchor="start">donation + shipment photos</text>\n<g><rect class="bx ext" x="1000" y="478" width="260" height="74" rx="10"/></g>\n<text class="a-ext" x="1018" y="508" font-size="13.5" text-anchor="start">LLM (optional)</text>\n<text class="mut" x="1018" y="530" font-size="12" text-anchor="start">CSV product matching</text>\n<path class="flow" d="M970,226 L1000,207" marker-end="url(#ah)"/>\n<path class="flow" d="M780,438 L1000,421" marker-end="url(#ah)"/>\n<text class="mut" x="890.0" y="423.5" font-size="12" text-anchor="middle">upload</text>\n<path class="flow" d="M780,470 L1000,515" marker-end="url(#ah)"/>\n<text class="mut" x="890.0" y="486.5" font-size="12" text-anchor="middle">match</text>\n<text class="t" x="40" y="780" font-size="16" text-anchor="start">Deploy</text>\n<g><rect class="bx ext" x="40" y="796" width="220" height="56" rx="10"/></g>\n<text class="a-ext" x="58" y="820" font-size="12.5" text-anchor="start">git push</text>\n<text class="mut" x="58" y="838" font-size="11" text-anchor="start">master branch</text>\n<g><rect class="bx ext" x="300" y="796" width="220" height="56" rx="10"/></g>\n<text class="a-ext" x="318" y="820" font-size="12.5" text-anchor="start">Railway</text>\n<text class="mut" x="318" y="838" font-size="11" text-anchor="start">auto redeploy</text>\n<path class="flow" d="M260,824 L300,824" marker-end="url(#ah)"/>\n<text class="legend" x="1000" y="626" font-size="13" text-anchor="start">Legend</text>\n<rect class="bx dev" x="1000" y="636" width="20" height="14" rx="3"/>\n<text class="legend" x="1028" y="648" font-size="12" text-anchor="start">frontend (Next.js)</text>\n<rect class="bx pm" x="1000" y="658" width="20" height="14" rx="3"/>\n<text class="legend" x="1028" y="670" font-size="12" text-anchor="start">backend / auth</text>\n<rect class="bx abm" x="1000" y="680" width="20" height="14" rx="3"/>\n<text class="legend" x="1028" y="692" font-size="12" text-anchor="start">data store</text>\n<rect class="bx ext" x="1000" y="702" width="20" height="14" rx="3"/>\n<text class="legend" x="1028" y="714" font-size="12" text-anchor="start">external / deploy</text>\n</svg>',
      ],
      [
        ["El libro de inventario", "The inventory ledger"],
        '<svg viewBox="-36 -64 1212 928" role="img" aria-label="Acopio Venezuela inventory ledger component diagram: donation, shipment and consumption forms hit one REST handler that validates quantities, resolves the center by role, then in a single Prisma transaction writes the record and upserts the per-center inventory, incrementing for donations and decrementing for shipments and consumption">\n<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0.5,0.8 L9,5 L0.5,9.2" fill="none" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></marker></defs>\n<text class="h" x="40" y="40" font-size="21" text-anchor="start">Acopio Venezuela: the inventory ledger (component diagram)</text>\n<text class="mut" x="42" y="65" font-size="13" text-anchor="start">C4 level 3 · donations add stock, shipments and consumption remove it, all in one transaction</text>\n<g transform="rotate(-0.5 170 187)"><rect class="bx dev" x="40" y="150" width="260" height="74" rx="10"/></g>\n<text class="t" x="58" y="180" font-size="17" text-anchor="start">Donation</text>\n<text class="a-dev" x="58" y="202" font-size="12.5" text-anchor="start">adds stock (+)</text>\n<g transform="rotate(0.4 170 299)"><rect class="bx dev" x="40" y="262" width="260" height="74" rx="10"/></g>\n<text class="t" x="58" y="292" font-size="17" text-anchor="start">Shipment</text>\n<text class="a-dev" x="58" y="314" font-size="12.5" text-anchor="start">removes stock (-)</text>\n<g transform="rotate(-0.4 170 411)"><rect class="bx dev" x="40" y="374" width="260" height="74" rx="10"/></g>\n<text class="t" x="58" y="404" font-size="16" text-anchor="start">Internal consumption</text>\n<text class="a-dev" x="58" y="426" font-size="12.5" text-anchor="start">removes stock (-)</text>\n<g transform="rotate(0.4 580 291)"><rect class="bx pm" x="420" y="236" width="320" height="110" rx="10"/></g>\n<text class="t" x="438" y="265" font-size="18" text-anchor="start">REST API handler</text>\n<text class="a-pm" x="438" y="285" font-size="12.5" text-anchor="start">POST /donaciones · /envios · /consumos</text>\n<text class="mut" x="438" y="304" font-size="12" text-anchor="start">authorize by role</text>\n<path class="flow" d="M300,187 L420,262" marker-end="url(#ah)"/>\n<path class="flow" d="M300,299 L420,291" marker-end="url(#ah)"/>\n<path class="flow" d="M300,411 L420,320" marker-end="url(#ah)"/>\n<g transform="rotate(-0.3 580 423)"><rect class="bx pm" x="420" y="392" width="320" height="62" rx="10"/></g>\n<text class="t" x="438" y="420" font-size="15.5" text-anchor="start">Validate quantities</text>\n<text class="mut" x="438" y="440" font-size="12" text-anchor="start">positive · finite</text>\n<g transform="rotate(0.3 580 517)"><rect class="bx pm" x="420" y="486" width="320" height="62" rx="10"/></g>\n<text class="t" x="438" y="514" font-size="15.5" text-anchor="start">Resolve center</text>\n<text class="mut" x="438" y="534" font-size="12" text-anchor="start">resolveCentroDestino · scoped by role</text>\n<g transform="rotate(-0.25 580 655)"><rect class="bx pm" x="400" y="580" width="360" height="150" rx="10"/></g>\n<text class="t" x="418" y="610" font-size="17" text-anchor="start">Prisma $transaction</text>\n<text class="a-pm" x="418" y="632" font-size="12.5" text-anchor="start">all or nothing</text>\n<text class="mut" x="418" y="656" font-size="12" text-anchor="start">1. create record + line items</text>\n<text class="mut" x="418" y="674" font-size="12" text-anchor="start">2. Inventario upsert</text>\n<text class="mut" x="432" y="692" font-size="11.5" text-anchor="start">+ donation   - shipment   - consumption</text>\n<path class="flow" d="M580,346 L580,392" marker-end="url(#ah)"/>\n<path class="flow" d="M580,454 L580,486" marker-end="url(#ah)"/>\n<path class="flow" d="M580,548 L580,580" marker-end="url(#ah)"/>\n<g transform="rotate(-0.5 965 660)"><rect class="bx abm" x="820" y="600" width="290" height="120" rx="10"/></g>\n<text class="t" x="838" y="632" font-size="17" text-anchor="start">PostgreSQL</text>\n<text class="a-abm" x="838" y="654" font-size="12.5" text-anchor="start">Inventario</text>\n<text class="mut" x="838" y="676" font-size="12" text-anchor="start">one row per center + product</text>\n<text class="mut" x="838" y="694" font-size="12" text-anchor="start">unique (center, product)</text>\n<path class="flow" d="M760,655 L820,660" marker-end="url(#ah)"/>\n<text class="mut" x="790.0" y="645" font-size="12" text-anchor="middle">upsert</text>\n</svg>',
      ],
    ],
  },
  programs: {
    name: "ABM Programs",
    role: ["ABM Manager, Kalungi", "ABM Manager, Kalungi"],
    when: "Feb 2023 - Present",
    summary: [
      "Lideré programas de ABM basados en datos para clientes B2B SaaS, superando objetivos en MQLs y engagement.",
      "Led data-driven ABM programs for B2B SaaS clients, surpassing targets on MQLs and engagement.",
    ],
    over: [
      "Como ABM Manager operé programas de account-based marketing para clientes B2B SaaS, desde la estrategia y la arquitectura CRM hasta la ejecución multicanal y el reporting.",
      "As ABM Manager I ran account-based marketing programs for B2B SaaS clients, from strategy and CRM architecture to multichannel execution and reporting.",
    ],
    problem: [
      "El pipeline enterprise de clientes B2B SaaS necesitaba generación de demanda medible y dirigida, alineada con las metas de crecimiento de cada cliente.",
      "Enterprise pipeline for B2B SaaS clients needed targeted, measurable demand generation aligned with each client's growth goals.",
    ],
    did: [
      "Diseñé y ejecuté campañas de ABM basadas en datos apuntando a cuentas de alto valor, construí y mantuve la arquitectura CRM, operé el outreach multicanal y reporté el desempeño a CMOs y stakeholders.",
      "I designed and executed data-driven ABM campaigns targeting high-value accounts, built and maintained the CRM architecture, ran multichannel outreach, and reported performance to CMOs and stakeholders.",
    ],
    results: [
      ["Superé objetivos de clientes en MQLs, engagement y suscriptores.", "Surpassed client targets on MQLs, engagement, and subscribers."],
      ["Alineé el output de marketing con los objetivos de negocio ejecutivos.", "Aligned marketing output with executive business objectives."],
      [
        "Lideré equipos cross-funcionales de copywriters, contenido y especialistas en automatización.",
        "Led cross-functional teams of copywriters, content, and automation specialists.",
      ],
    ],
    dec: [],
    chal: [],
    hl: [],
    stack: ["HubSpot", "Salesforce", "Apollo", "ZoomInfo", "Sales Navigator", "Power BI"],
    links: [],
    m: [
      [
        ["Sobre objetivo", "Above target"],
        ["MQLs y engagement", "MQLs &amp; engagement"],
      ],
      [
        ["CMO", "CMO"],
        ["alineación con stakeholders", "stakeholder alignment"],
      ],
    ],
    g: [],
    d: [],
  },
  pso: {
    name: "PSO Hub",
    role: ["Herramienta interna de Kalungi", "Internal tool at Kalungi"],
    when: "2026",
    summary: [
      "Cada onboarding de HubSpot en un solo lugar: sesiones, personas, plazos y tareas, con los proyectos en riesgo a la vista.",
      "Every HubSpot onboarding in one place: sessions, people, deadlines and tasks, with at-risk projects in plain sight.",
    ],
    over: [
      "PSO Hub organiza los onboardings de HubSpot que llevo en Kalungi, dentro del programa Partner Scaled Onboarding.",
      "PSO Hub organizes the HubSpot onboardings I run at Kalungi, within the Partner Scaled Onboarding program.",
    ],
    problem: [
      "Cada onboarding tenía sesiones, tareas y plazos en sitios distintos.",
      "Every onboarding had its sessions, tasks and deadlines in different places.",
    ],
    did: [
      "Una herramienta que junta HubSpot, Calendar, Drive y Gmail, y se sincroniza cada 15 minutos. Las etapas se cambian ahí mismo y se guardan en HubSpot.",
      "A tool that brings HubSpot, Calendar, Drive and Gmail together and syncs every 15 minutes. Stages change in the tool and are saved to HubSpot.",
    ],
    results: [
      ["En producción en Railway.", "In production on Railway."],
      ["Avisa qué onboarding está en riesgo y por qué.", "Flags which onboarding is at risk, and why."],
    ],
    dec: [],
    chal: [],
    hl: [],
    stack: ["FastAPI", "React 19", "PostgreSQL", "Redis", "Railway"],
    links: [],
    m: [],
    g: [["/img/how-pso.jpg", ["Ficha de un onboarding", "One onboarding"]]],
    d: [],
  },
};
