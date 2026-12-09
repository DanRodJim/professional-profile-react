import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      "Home": "Home",
      "Studies": "Studies",
      "Skills": "Skills",
      "Experience": "Experience",
      "Projects": "Projects",
      "Hobbies": "Hobbies",
      "Contact": "Contact",
      "Language": "Language",
      "Main menu": "Main menu",

      "Daniel Gustavo Rodriguez Jimenez": "Daniel Gustavo Rodríguez Jiménez",
      "Full-Stack Software Engineer": "Full-Stack Software Engineer",

      "Hi, I'm": "Hi, I'm",
      "hero_tagline": "I build scalable backend systems and web applications, from authentication platforms to AI-powered products.",
      "View projects": "View projects",
      "Contact me": "Contact me",
      "Download CV": "Download CV",
      "4+ years": "4+ years",
      "of professional experience": "of professional experience",
      "Backend focus": "Backend focus",
      "Authentication, APIs and microservices": "Authentication, APIs and microservices",
      "Full-stack and AI": "Full-stack and AI",
      "Next.js apps and LLM integration": "Next.js apps and LLM integration",
      "About me": "About me",
      "about_1": "I'm a Full-Stack Software Engineer from Costa Rica with 4+ years of experience building scalable backend systems and web applications.",
      "about_2": "I have designed backend services, authentication and authorization platforms, microservices, and high-performance APIs using Node.js, TypeScript, Python, PostgreSQL, Kafka, and AWS. I also have hands-on experience building modern web applications with Next.js and integrating AI capabilities through LLM APIs.",
      "about_3": "I focus on maintainable architecture, system reliability, and end-to-end software development. I'm a huge technology enthusiast, always learning new things, and I'm not satisfied with the bare minimum: I always strive to make every solution as polished and efficient as possible.",

      "Let's talk": "Let's talk",
      "contact_intro": "I'm open to new opportunities and collaborations. The best way to reach me is by email, and you can also find me on LinkedIn and GitHub.",
      "Email": "Email",
      "This portfolio was built with React, Vite and hand-written CSS.": "This portfolio was built with React, Vite and hand-written CSS.",
      "View the source code on GitHub": "View the source code on GitHub",

      "Tech Stack:": "Tech Stack:",

      "Senior Software Engineer - Wind River": "Senior Software Engineer - Wind River",
      "September 2020 - May 2024": "September 2020 - May 2024",
      "Designed and developed backend services for high-scale authentication and authorization systems, supporting secure access control across enterprise applications.": "Designed and developed backend services for high-scale authentication and authorization systems, supporting secure access control across enterprise applications.",
      "Improved system performance by optimizing database queries and service logic, reducing response times and improving application efficiency.": "Improved system performance by optimizing database queries and service logic, reducing response times and improving application efficiency.",
      "Implemented asynchronous communication using Kafka to improve system scalability, reliability, and fault tolerance.": "Implemented asynchronous communication using Kafka to improve system scalability, reliability, and fault tolerance.",
      "Contributed to microservices architecture design, enhancing system maintainability and scalability.": "Contributed to microservices architecture design, enhancing system maintainability and scalability.",
      "Improved observability across backend services by implementing structured logging and robust error handling, enabling more effective troubleshooting and improving system reliability.": "Improved observability across backend services by implementing structured logging and robust error handling, enabling more effective troubleshooting and improving system reliability.",
      "Led code reviews to maintain code quality, enforce development best practices, and improve maintainability.": "Led code reviews to maintain code quality, enforce development best practices, and improve maintainability.",
      "Collaborated with cross-functional teams to investigate and resolve complex technical issues across the software development lifecycle.": "Collaborated with cross-functional teams to investigate and resolve complex technical issues across the software development lifecycle.",

      "Software Developer Intern - GoLabs Tech": "Software Developer Intern - GoLabs Tech",
      "January 2020 - February 2020": "January 2020 - February 2020",
      "Migrated a production application from Ruby on Rails 5 to Rails 6 while maintaining system stability and compatibility.": "Migrated a production application from Ruby on Rails 5 to Rails 6 while maintaining system stability and compatibility.",
      "Collaborated with engineering and QA teams to validate application functionality throughout the migration.": "Collaborated with engineering and QA teams to validate application functionality throughout the migration.",
      "This internship was part of the prize for winning a programming contest.": "This internship was part of the prize for winning a programming contest.",

      "Software Developer (Part-time) - KeynaSoft": "Software Developer (Part-time) - KeynaSoft",
      "September 2018 - November 2018": "September 2018 - November 2018",
      "Developed custom Odoo ERP modules using Python and PostgreSQL.": "Developed custom Odoo ERP modules using Python and PostgreSQL.",
      "Implemented new features to extend system functionality based on user requirements.": "Implemented new features to extend system functionality based on user requirements.",
      "Conducted root-cause analysis to troubleshoot and resolve software defects and data inconsistencies.": "Conducted root-cause analysis to troubleshoot and resolve software defects and data inconsistencies.",

      "Travel Planning Platform": "Travel Planning Platform",
      "2025 - Present": "2025 - Present",
      "Visit site": "Visit site",
      "Professional Portfolio": "Professional Portfolio",
      "2026 - Present": "2026 - Present",
      "View code": "View code",
      "Designed and built this bilingual (English/Spanish) portfolio with React, Vite and hand-written CSS, detecting the visitor's language and remembering their choice.": "Designed and built this bilingual (English/Spanish) portfolio with React, Vite and hand-written CSS, detecting the visitor's language and remembering their choice.",
      "Reached 100 in all four Lighthouse categories (performance, accessibility, best practices and SEO) with responsive images, font preloading and semantic, accessible markup.": "Reached 100 in all four Lighthouse categories (performance, accessibility, best practices and SEO) with responsive images, font preloading and semantic, accessible markup.",
      "Covered every page in both languages with Playwright end-to-end tests on desktop and mobile, run by GitHub Actions on every push together with linting and the production build.": "Covered every page in both languages with Playwright end-to-end tests on desktop and mobile, run by GitHub Actions on every push together with linting and the production build.",
      "Deployed on Vercel with client-side routing, SEO and social sharing metadata, a sitemap and analytics.": "Deployed on Vercel with client-side routing, SEO and social sharing metadata, a sitemap and analytics.",
      "Designed and developed a full-stack travel planning platform for managing trips, flights, accommodations, activities, expenses, and travel companions.": "Designed and developed a full-stack travel planning platform for managing trips, flights, accommodations, activities, expenses, and travel companions.",
      "Built scalable REST APIs using FastAPI and PostgreSQL following clean architecture principles and structured data access patterns.": "Built scalable REST APIs using FastAPI and PostgreSQL following clean architecture principles and structured data access patterns.",
      "Implemented JWT and OAuth 2.0 authentication with role-based access control and request validation.": "Implemented JWT and OAuth 2.0 authentication with role-based access control and request validation.",
      "Integrated Groq and OpenRouter LLM APIs to generate itemized travel budget estimates based on user preferences, destinations, trip duration, and planned activities.": "Integrated Groq and OpenRouter LLM APIs to generate itemized travel budget estimates based on user preferences, destinations, trip duration, and planned activities.",
      "Developed asynchronous background processing and comprehensive API documentation using OpenAPI/Swagger.": "Developed asynchronous background processing and comprehensive API documentation using OpenAPI/Swagger.",
      "Implemented automated tests, structured logging, observability, and centralized error handling to improve system reliability and maintainability.": "Implemented automated tests, structured logging, observability, and centralized error handling to improve system reliability and maintainability.",
      
      "My Hobbies & Interests": "My Hobbies & Interests",
      "Travel": "Travel",
      "I have visited some different countries like Japan, Denmark, Switzerland, among others.": "I have visited some different countries like Japan, Denmark, Switzerland, among others.",
      "Soccer": "Soccer",
      "I frequently play soccer with friends and watch professional matches when my favorite teams play.": "I frequently play soccer with friends and watch professional matches when my favorite teams play.",
      "Gaming": "Gaming",
      "I relax from long days playing some of my favorite video games. My favorite one is Dota 2.": "I relax from long days playing some of my favorite video games. My favorite one is Dota 2.",
      "Anime and Manga": "Anime and Manga",
      "I have watched anime and read manga since my childhood and I still enjoy it a lot.": "I have watched anime and read manga since my childhood and I still enjoy it a lot.",
      
      "Hard Skills": "Hard Skills",
      "Soft Skills": "Soft Skills",
      "Technical skills by area": "Technical skills by area",
      "Proficiency levels": "Proficiency levels",
      "Advanced": "Advanced",
      "Intermediate": "Intermediate",
      "Basic": "Basic",
      "Languages": "Languages",
      "Backend": "Backend",
      "Databases": "Databases",
      "Authentication": "Authentication",
      "Architecture": "Architecture",
      "Cloud & DevOps": "Cloud & DevOps",
      "AI": "AI",
      "Frontend": "Frontend",
      "Tools & practices": "Tools & practices",
      "LLM Integration": "LLM Integration",
      "Microservices": "Microservices",
      "These are some attributes that define me as a worker and as a person:": "These are some attributes that define me as a worker and as a person:",
      
      "Problem Solving": "Problem Solving",
      "Adaptable": "Adaptable",
      "Continuous Learning": "Continuous Learning",
      "Assertive communication": "Assertive communication",
      "Empathic": "Empathic",
      "Proactive": "Proactive",
      "Time management and self-management": "Time management and self-management",
      "Critical thinking": "Critical thinking",
      "Responsible": "Responsible",
      "Teamwork and Collaboration": "Teamwork and Collaboration",
      "Focused on solutions": "Focused on solutions",
      "Attention to detail": "Attention to detail",
      
      "university_description": "I graduated from the Costa Rica Institute of Technology with a Bachelor's degree in Computer Engineering. I must say that my time at university was very important because of the amount I learned, not only about my field of study but also about aspects of life and even about myself. During my university years, I had many experiences, both good and bad; I faced setbacks and made mistakes from which I had to learn and overcome. Beyond my talent, I also had to demonstrate a strong attitude and great effort to earn my degree, and now I can proudly say that I succeeded and overcame a huge challenge that is now the cornerstone of my professional career.",
      "Certifications": "Certifications",
      "Education": "Education",
      "B.S. in Computer Engineering": "B.S. in Computer Engineering",
      "View credential": "View credential",
      "February 2026": "February 2026",
      "July 2025": "July 2025",

      "Page not found": "Page not found",
      "The page you are looking for doesn't exist or has been moved.": "The page you are looking for doesn't exist or has been moved.",
      "Back to home": "Back to home",
      
    }
  },
  es: {
    translation: {
      
      "Home": "Inicio",
      "Studies": "Estudios",
      "Skills": "Habilidades",
      "Experience": "Experiencia",
      "Projects": "Proyectos",
      "Hobbies": "Pasatiempos",
      "Contact": "Contacto",
      "Language": "Idioma",
      "Main menu": "Menú principal",

      "Daniel Gustavo Rodriguez Jimenez": "Daniel Gustavo Rodríguez Jiménez",
      "Full-Stack Software Engineer": "Ingeniero de Software Full-Stack",

      "Hi, I'm": "Hola, soy",
      "hero_tagline": "Construyo sistemas backend escalables y aplicaciones web, desde plataformas de autenticación hasta productos con inteligencia artificial.",
      "View projects": "Ver proyectos",
      "Contact me": "Contáctame",
      "Download CV": "Descargar CV",
      "4+ years": "Más de 4 años",
      "of professional experience": "de experiencia profesional",
      "Backend focus": "Enfoque backend",
      "Authentication, APIs and microservices": "Autenticación, APIs y microservicios",
      "Full-stack and AI": "Full-stack e IA",
      "Next.js apps and LLM integration": "Apps con Next.js e integración de LLM",
      "About me": "Sobre mí",
      "about_1": "Soy Ingeniero de Software Full-Stack de Costa Rica con más de 4 años de experiencia construyendo sistemas backend escalables y aplicaciones web.",
      "about_2": "He diseñado servicios backend, plataformas de autenticación y autorización, microservicios y APIs de alto rendimiento con Node.js, TypeScript, Python, PostgreSQL, Kafka y AWS. También tengo experiencia práctica creando aplicaciones web modernas con Next.js e integrando capacidades de IA mediante APIs de LLM.",
      "about_3": "Me enfoco en una arquitectura mantenible, en la confiabilidad de los sistemas y en el desarrollo de software de principio a fin. Soy un gran entusiasta de la tecnología, siempre estoy aprendiendo cosas nuevas y no me conformo con lo mínimo: siempre busco que cada solución sea lo más pulida y eficiente posible.",

      "Let's talk": "Hablemos",
      "contact_intro": "Estoy abierto a nuevas oportunidades y colaboraciones. La mejor forma de contactarme es por correo, y también me puedes encontrar en LinkedIn y GitHub.",
      "Email": "Correo",
      "This portfolio was built with React, Vite and hand-written CSS.": "Este portafolio fue creado con React, Vite y CSS escrito a mano.",
      "View the source code on GitHub": "Ver el código fuente en GitHub",

      "Tech Stack:": "Tecnologías:",

      "Senior Software Engineer - Wind River": "Ingeniero de Software Senior - Wind River",
      "September 2020 - May 2024": "Setiembre 2020 - Mayo 2024",
      "Designed and developed backend services for high-scale authentication and authorization systems, supporting secure access control across enterprise applications.": "Diseñé y desarrollé servicios backend para sistemas de autenticación y autorización de gran escala, dando soporte al control de acceso seguro en aplicaciones empresariales.",
      "Improved system performance by optimizing database queries and service logic, reducing response times and improving application efficiency.": "Mejoré el rendimiento del sistema optimizando consultas a la base de datos y la lógica de los servicios, reduciendo los tiempos de respuesta y aumentando la eficiencia de la aplicación.",
      "Implemented asynchronous communication using Kafka to improve system scalability, reliability, and fault tolerance.": "Implementé comunicación asíncrona con Kafka para mejorar la escalabilidad, la confiabilidad y la tolerancia a fallos del sistema.",
      "Contributed to microservices architecture design, enhancing system maintainability and scalability.": "Contribuí al diseño de la arquitectura de microservicios, mejorando la mantenibilidad y la escalabilidad del sistema.",
      "Improved observability across backend services by implementing structured logging and robust error handling, enabling more effective troubleshooting and improving system reliability.": "Mejoré la observabilidad de los servicios backend implementando logging estructurado y un manejo de errores robusto, lo que facilitó la resolución de problemas y mejoró la confiabilidad del sistema.",
      "Led code reviews to maintain code quality, enforce development best practices, and improve maintainability.": "Lideré revisiones de código para mantener la calidad, aplicar buenas prácticas de desarrollo y mejorar la mantenibilidad.",
      "Collaborated with cross-functional teams to investigate and resolve complex technical issues across the software development lifecycle.": "Colaboré con equipos multidisciplinarios para investigar y resolver problemas técnicos complejos a lo largo del ciclo de vida del desarrollo de software.",

      "Software Developer Intern - GoLabs Tech": "Pasante de Desarrollo de Software - GoLabs Tech",
      "January 2020 - February 2020": "Enero 2020 - Febrero 2020",
      "Migrated a production application from Ruby on Rails 5 to Rails 6 while maintaining system stability and compatibility.": "Migré una aplicación en producción de Ruby on Rails 5 a Rails 6, manteniendo la estabilidad y la compatibilidad del sistema.",
      "Collaborated with engineering and QA teams to validate application functionality throughout the migration.": "Colaboré con los equipos de ingeniería y QA para validar el funcionamiento de la aplicación durante toda la migración.",
      "This internship was part of the prize for winning a programming contest.": "Esta pasantía formó parte del premio por haber ganado un torneo de programación.",

      "Software Developer (Part-time) - KeynaSoft": "Desarrollador de Software (medio tiempo) - KeynaSoft",
      "September 2018 - November 2018": "Setiembre 2018 - Noviembre 2018",
      "Developed custom Odoo ERP modules using Python and PostgreSQL.": "Desarrollé módulos personalizados para el ERP Odoo usando Python y PostgreSQL.",
      "Implemented new features to extend system functionality based on user requirements.": "Implementé nuevas funcionalidades para ampliar el sistema según los requerimientos de los usuarios.",
      "Conducted root-cause analysis to troubleshoot and resolve software defects and data inconsistencies.": "Realicé análisis de causa raíz para diagnosticar y resolver defectos de software e inconsistencias de datos.",

      "Travel Planning Platform": "Plataforma de Planificación de Viajes",
      "2025 - Present": "2025 - Actualidad",
      "Visit site": "Visitar sitio",
      "Professional Portfolio": "Portafolio profesional",
      "2026 - Present": "2026 - Actualidad",
      "View code": "Ver código",
      "Designed and built this bilingual (English/Spanish) portfolio with React, Vite and hand-written CSS, detecting the visitor's language and remembering their choice.": "Diseñé y construí este portafolio bilingüe (inglés/español) con React, Vite y CSS escrito a mano, que detecta el idioma del visitante y recuerda su elección.",
      "Reached 100 in all four Lighthouse categories (performance, accessibility, best practices and SEO) with responsive images, font preloading and semantic, accessible markup.": "Alcancé 100 en las cuatro categorías de Lighthouse (rendimiento, accesibilidad, buenas prácticas y SEO) con imágenes adaptables, precarga de fuentes y un marcado semántico y accesible.",
      "Covered every page in both languages with Playwright end-to-end tests on desktop and mobile, run by GitHub Actions on every push together with linting and the production build.": "Cubrí todas las páginas en ambos idiomas con pruebas end-to-end de Playwright en escritorio y móvil, que GitHub Actions ejecuta en cada push junto con el lint y el build de producción.",
      "Deployed on Vercel with client-side routing, SEO and social sharing metadata, a sitemap and analytics.": "Lo desplegué en Vercel con enrutamiento del lado del cliente, metadatos para SEO y redes sociales, sitemap y analíticas.",
      "Designed and developed a full-stack travel planning platform for managing trips, flights, accommodations, activities, expenses, and travel companions.": "Diseñé y desarrollé una plataforma full-stack de planificación de viajes para gestionar viajes, vuelos, alojamientos, actividades, gastos y acompañantes.",
      "Built scalable REST APIs using FastAPI and PostgreSQL following clean architecture principles and structured data access patterns.": "Construí APIs REST escalables con FastAPI y PostgreSQL siguiendo principios de arquitectura limpia y patrones estructurados de acceso a datos.",
      "Implemented JWT and OAuth 2.0 authentication with role-based access control and request validation.": "Implementé autenticación con JWT y OAuth 2.0, con control de acceso basado en roles y validación de solicitudes.",
      "Integrated Groq and OpenRouter LLM APIs to generate itemized travel budget estimates based on user preferences, destinations, trip duration, and planned activities.": "Integré las APIs de LLM de Groq y OpenRouter para generar presupuestos de viaje detallados según las preferencias del usuario, los destinos, la duración del viaje y las actividades planificadas.",
      "Developed asynchronous background processing and comprehensive API documentation using OpenAPI/Swagger.": "Desarrollé procesamiento asíncrono en segundo plano y documentación completa de la API con OpenAPI/Swagger.",
      "Implemented automated tests, structured logging, observability, and centralized error handling to improve system reliability and maintainability.": "Implementé pruebas automatizadas, logging estructurado, observabilidad y manejo centralizado de errores para mejorar la confiabilidad y la mantenibilidad del sistema.",
      
      "My Hobbies & Interests": "Mis Pasatiempos e Intereses",
      "Travel": "Viajar",
      "I have visited some different countries like Japan, Denmark, Switzerland, among others.": "He visitado varios países diferentes tales como Japón, Dinamarca, Suiza, entre otros.",
      "Soccer": "Fútbol",
      "I frequently play soccer with friends and watch professional matches when my favorite teams play.": "Frecuentemente salgo a jugar fútbol con amigos y me gusta observar los partidos profesionales de mis equipos favoritos.",
      "Gaming": "Videojuegos",
      "I relax from long days playing some of my favorite video games. My favorite one is Dota 2.": "Me relajo de días largos y cansados al jugar algunos de mis videojuegos favoritos. Mi videojuego favorito es Dota 2.",
      "Anime and Manga": "Anime y Manga",
      "I have watched anime and read manga since my childhood and I still enjoy it a lot.": "He visto anime y leído manga desde mi juventud y aún disfruto mucho al hacerlo.",
      
      "Hard Skills": "Habilidades Técnicas",
      "Soft Skills": "Habilidades Blandas",
      "Technical skills by area": "Habilidades técnicas por área",
      "Proficiency levels": "Niveles de dominio",
      "Advanced": "Avanzado",
      "Intermediate": "Intermedio",
      "Basic": "Básico",
      "Languages": "Lenguajes",
      "Backend": "Backend",
      "Databases": "Bases de datos",
      "Authentication": "Autenticación",
      "Architecture": "Arquitectura",
      "Cloud & DevOps": "Cloud y DevOps",
      "AI": "Inteligencia artificial",
      "Frontend": "Frontend",
      "Tools & practices": "Herramientas y prácticas",
      "LLM Integration": "Integración de LLM",
      "Microservices": "Microservicios",
      "These are some attributes that define me as a worker and as a person:": "Estos son algunos atributos que me definen como trabajador y como persona:",
      
      "Problem Solving": "Solución de problemas",
      "Adaptable": "Adaptable",
      "Continuous Learning": "Aprendizaje continuo",
      "Assertive communication": "Comunicación asertiva",
      "Empathic": "Empático",
      "Proactive": "Proactivo",
      "Time management and self-management": "Gestión del tiempo y autogestión",
      "Critical thinking": "Pensamiento crítico",
      "Responsible": "Responsable",
      "Teamwork and Collaboration": "Trabajo en equipo y colaboración",
      "Focused on solutions": "Enfocado en soluciones",
      "Attention to detail": "Atención al detalle",
      
      "university_description": "Soy graduado del Tecnológico de Costa Rica en la carrera de Ingeniería en Computación con el grado de bachillerato universitario. Debo decir que mi paso por la universidad fue muy importante por la cantidad de cosas que aprendí, no solo sobre la carrera sino también sobre aspectos de la vida e incluso sobre mi mismo. Durante la universidad tuve muchas experiencias, buenas y malas, tuve tropiezos y errores de los que tuve que aprender y levantarme. Más allá de mi talento, tuve también que poner una gran actitud y esfuerzo para lograr obtener mi título universitario y ahora con orgullo puedo decir que logré salir adelante y superar un reto enorme que ahora es la piedra angular de mi carrera profesional.",
      "Certifications": "Certificaciones",
      "Education": "Educación",
      "B.S. in Computer Engineering": "Bachillerato en Ingeniería en Computación",
      "View credential": "Ver credencial",
      "February 2026": "Febrero 2026",
      "July 2025": "Julio 2025",

      "Page not found": "Página no encontrada",
      "The page you are looking for doesn't exist or has been moved.": "La página que buscas no existe o fue movida.",
      "Back to home": "Volver al inicio",
      
    }
  }
};

export const SUPPORTED_LANGUAGES = ['en', 'es'];
export const LANGUAGE_STORAGE_KEY = 'language';

// Priority: language the visitor chose before > browser language > English.
function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (SUPPORTED_LANGUAGES.includes(saved)) return saved;
  } catch {
    // localStorage can be unavailable (privacy mode, blocked storage)
  }

  const browserLanguages = navigator.languages?.length ? navigator.languages : [navigator.language];
  const match = browserLanguages
    .map((lang) => lang?.slice(0, 2).toLowerCase())
    .find((lang) => SUPPORTED_LANGUAGES.includes(lang));
  return match || 'en';
}

// Keep <html lang> in sync so screen readers, translators and search engines
// know which language the page is in.
i18n.on('languageChanged', (lng) => {
  document.documentElement.lang = lng;
});

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: getInitialLanguage(),
    supportedLngs: SUPPORTED_LANGUAGES,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;