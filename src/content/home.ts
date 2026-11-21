import type { Locale } from '@/lib/site';

/*
 * Voice: first-person engineer, plain and exact. "I" for the work, "you" for
 * what the buyer gets. Sentences of 8 to 16 words; no humour; house words:
 * agent, call, prototype, evals, production. Every figure comes from the CV.
 */

export interface Row {
  name: string;
  line: string;
  value: string;
}

export interface Step {
  title: string;
  line: string;
}

export interface Faq {
  q: string;
  a: string;
}

export interface HomeCopy {
  meta: { title: string; description: string };
  nav: {
    services: string;
    work: string;
    process: string;
    blog: string;
    other: string;
    otherLabel: string;
    menu: string;
    skip: string;
  };
  book: string;
  hero: { h1: string; lead: string; second: string; label: string };
  services: {
    h2: string;
    line: string;
    rows: Row[];
    link: string;
    diagram: object;
  };
  work: {
    h2: string;
    line: string;
    voice: {
      title: string;
      line: string;
      status: string;
      agent: string;
      with: string;
      caption: string;
      label: string;
    };
    chat: {
      done: string;
      thanks: string;
      agent: string;
      online: string;
      day: string;
      q: string;
      a: string;
      aBold: string;
      src1: string;
      src2: string;
      reply: string;
      input: string;
    };
    calendar: {
      title: string;
      line: string;
      month: string;
      year: string;
      range: string;
      dow: string[];
      ev: [Row, Row, Row];
      label: string;
    };
  };
  process: {
    h2: string;
    steps: [Step, Step, Step];
    checklist: { title: string; count: string; items: string[]; label: string };
    files: {
      status: string;
      reading: string;
      label: string;
      items: { name: string; kind: string }[];
    };
    term: {
      label: string;
      files: string;
      passed: string;
      tests: string;
      done: string;
    };
  };
  experience: {
    h2: string;
    muted: string;
    rows: Row[];
    cv: string;
    toolsLabel: string;
    tools: { id: string; name: string; meta: string; cls?: string }[];
  };
  writing: {
    h2: string;
    line: string;
    link: string;
    empty: string;
    lang: string;
  };
  faq: { h2: string; line: string; link: string; items: Faq[] };
  close: { h2: string; line: string };
  footer: {
    lede: string;
    cols: { title: string; links: { label: string; href: string }[] }[];
    legal: string;
    marks: string;
  };
  blog: {
    title: string;
    description: string;
    h1: string;
    lead: string;
    search: string;
    searchButton: string;
    all: string;
    tagsLabel: string;
    none: string;
    clear: string;
    back: string;
    readPost: string;
    count: (n: number) => string;
  };
}

const tools = (es: boolean) => [
  {
    id: 'claude',
    name: 'Claude',
    meta: es ? 'Modelos y Claude Code' : 'Models and Claude Code',
  },
  {
    id: 'openai',
    name: 'OpenAI',
    meta: es ? 'Modelos' : 'Models',
    cls: 'ic-ink',
  },
  {
    id: 'langchain',
    name: 'LangChain',
    meta: es ? 'Agentes' : 'Agents',
    cls: 'ic-ink',
  },
  {
    id: 'python',
    name: 'Python',
    meta: es ? 'Datos y agentes' : 'Data and agents',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    meta: es ? 'Producto' : 'Product code',
  },
  { id: 'nodejs', name: 'Node.js', meta: 'APIs' },
  { id: 'nestjs', name: 'NestJS', meta: es ? 'Servicios' : 'Services' },
  { id: 'nextjs', name: 'Next.js', meta: 'Web' },
  { id: 'react', name: 'React', meta: 'UI' },
  {
    id: 'postgres',
    name: 'PostgreSQL',
    meta: es ? 'Datos y vectores' : 'Data and vectors',
  },
  { id: 'aws', name: 'AWS', meta: 'Lambda, ECS', cls: 'ic-land' },
  {
    id: 'docker',
    name: 'Docker',
    meta: es ? 'Despliegue' : 'Deploys',
    cls: 'ic-land',
  },
];

export const home: Record<Locale, HomeCopy> = {
  en: {
    meta: {
      title:
        'Luis Andrade: freelance full-stack engineer for AI in your product',
      description:
        'Freelance full-stack engineer in Bogotá working U.S. hours. I build your product and the AI inside it: chat and voice agents, RAG search and LLM features.',
    },
    nav: {
      services: 'Services',
      work: 'Work',
      process: 'Process',
      blog: 'Blog',
      other: 'Español',
      otherLabel: 'Ver en español',
      menu: 'Menu',
      skip: 'Skip to content',
    },
    book: 'Book a call',
    hero: {
      h1: 'Full-stack engineer who builds AI into your product',
      lead: 'I build the app end to end and the AI inside it: chat and voice agents, answers from your own documents (RAG) and LLM features, for U.S. and LATAM teams. One agent I built handles 1,200+ conversations a month.',
      second: 'See the medical agent',
      label:
        'A website chat where the clinic’s agent moves a patient’s check-up to a free slot',
    },
    services: {
      h2: 'Services for agents, RAG and full-stack apps',
      line: 'Three kinds of project, in Python and TypeScript, built on your own data and tools.',
      rows: [
        {
          name: 'Chat and voice agents',
          line: 'Agents that book appointments, answer questions and sell from your catalogue, on the web or the phone.',
          value: 'LangChain, MCP',
        },
        {
          name: 'RAG and LLM features',
          line: 'Answers grounded in your documents, with evals that show when a change makes them worse.',
          value: 'Postgres, evals',
        },
        {
          name: 'Full-stack MVPs',
          line: 'The web app, API and cloud setup the AI needs, built with Next.js, NestJS and AWS.',
          value: 'Next.js, NestJS',
        },
      ],
      link: 'See how a project runs',
      diagram: {
        layout: 'lanes',
        ground: 'none',
        motion: { pulse: 'none' },
        alt: 'A customer message reaches your agent, which answers with sources, books the slot and logs the case in your app.',
        input: {
          label: 'Message',
          icon: 'ui:message-square',
          sub: 'Web, chat, phone',
        },
        core: { label: 'Your agent', icon: 'langchain' },
        lanes: [
          {
            label: 'Answer',
            icon: 'postgres',
            done: true,
            sub: 'From your docs',
          },
          {
            label: 'Booking',
            icon: 'ui:calendar-check',
            done: true,
            sub: 'Your calendar',
          },
          { label: 'Case', icon: 'nestjs', done: true, sub: 'Your API' },
        ],
      },
    },
    work: {
      h2: 'A voice and chat agent for a medical center',
      line: 'In production it handles 1,200+ conversations a month and has booked or moved 400+ appointments at 98% task accuracy.',
      voice: {
        title: 'Answers the clinic’s phone line',
        line: 'Speech-to-text, MCP tools and text-to-speech on a FreePBX line, so callers book or move a visit by talking.',
        status: 'On a call',
        agent: 'Clinic assistant',
        with: 'with a patient',
        caption: 'Thursday at 4:30 is open. Shall I book it for you?',
        label:
          'A phone call with the clinic’s voice agent offering a free slot',
      },
      chat: {
        agent: 'Clinic assistant',
        online: 'Online',
        day: 'Today, 9:41',
        q: 'Can I move my check-up to next week?',
        a: 'Yes. Tuesday at 9:00 and Thursday at 4:30 are open.',
        aBold: 'Which one suits you?',
        src1: 'Appointments',
        src2: 'Clinic schedule',
        reply: 'Tuesday, please.',
        done: 'Done. Your check-up is booked for Tuesday at 9:00.',
        thanks: 'Perfect, thanks.',
        input: 'Write a message',
      },
      calendar: {
        title: 'Keeps the clinic’s calendar full',
        line: 'RAG over the clinic’s services in Postgres. The two agents cut operational work by 78%.',
        month: 'November',
        year: '2026',
        range: 'Nov 16 – 20',
        dow: ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'],
        ev: [
          { name: 'Check-up', line: 'Booked by phone', value: '16' },
          { name: 'Lab results', line: 'Moved on the chat', value: '18' },
          { name: 'Cleaning', line: 'Booked on the chat', value: '20' },
        ],
        label:
          'The clinic’s calendar for one week with appointments the agents booked and moved',
      },
    },
    process: {
      h2: 'How a project runs',
      steps: [
        {
          title: 'A call to scope the work',
          line: 'We go through the task, the data it needs and the systems it must reach, then agree on a first version.',
        },
        {
          title: 'A prototype on your own data',
          line: 'The agent runs on your real documents and tools early, so you judge real answers instead of slides.',
        },
        {
          title: 'Evals, then production',
          line: 'Each change runs against a test set of real conversations before it reaches your users.',
        },
      ],
      checklist: {
        title: 'Scope for the first version',
        count: '3 of 5',
        items: [
          'The task the agent owns',
          'The data it reads',
          'The systems it must reach',
          'What counts as a right answer',
          'The first version, agreed',
        ],
        label:
          'A scoping checklist: the task, the data, the systems, the success test and the first version',
      },
      files: {
        status: '5 sources read',
        reading: 'Reading {n} of {total}',
        label: 'The agent reading a clinic’s documents and tables',
        items: [
          { name: 'Services and prices', kind: 'Google Sheets' },
          { name: 'Booking rules', kind: 'Google Docs' },
          { name: 'Help center', kind: 'Notion' },
          { name: 'Appointments', kind: 'PostgreSQL' },
          { name: 'Intake FAQ', kind: 'Markdown' },
        ],
      },
      term: {
        label: 'An eval run where every conversation test passes',
        files: '4 of 4 suites',
        passed: 'passed',
        tests: 'Cases',
        done: 'Done',
      },
    },
    experience: {
      h2: '9 years in production',
      muted: 'Remote for U.S. and LATAM teams since 2017.',
      rows: [
        {
          name: 'BairesDev',
          line: 'Python analytics and a shared UI library',
          value: '2024–2026',
        },
        {
          name: 'Kualty',
          line: 'Low-code builder, CRM backend and CLI',
          value: '2023',
        },
        {
          name: 'Treinta',
          line: 'Led Next.js microfrontends and NestJS APIs',
          value: '2022–2023',
        },
        {
          name: 'Rootstack',
          line: 'Real-time geolocation and AWS Lambda APIs',
          value: '2021–2022',
        },
        {
          name: 'IMUKO',
          line: 'Live posture feedback from sensor data',
          value: '2021–2022',
        },
        {
          name: 'buenaPeople',
          line: 'Tech lead for 5 developers',
          value: '2019–2020',
        },
      ],
      cv: 'Download my CV',
      toolsLabel: 'Tools I ship with',
      tools: tools(false),
    },
    writing: {
      h2: 'Posts on React, Node.js and AI',
      line: 'I write tutorials in Spanish and publish videos about Claude Code and Node.js on YouTube.',
      link: 'Read the blog',
      empty: 'New posts are on the way.',
      lang: 'In Spanish',
    },
    faq: {
      h2: 'Questions before you book',
      line: 'What usually comes up before a first call.',
      link: 'Book a call',
      items: [
        {
          q: 'What happens on the 15-minute call?',
          a: 'We go through the task, the data it needs and the systems it must reach. You leave knowing whether I am a fit and what a first version could look like.',
        },
        {
          q: 'How soon do we see it working?',
          a: 'The first milestone is a prototype on your real documents and tools, so you judge real answers instead of slides.',
        },
        {
          q: 'What if the agent gets things wrong?',
          a: 'Each change runs against a test set of real conversations before it reaches your users. The medical center’s agent runs at 98% task accuracy.',
        },
        {
          q: 'Can you work inside our codebase?',
          a: 'Yes. I write Python and TypeScript (Node.js, NestJS, Next.js, React) and join your repo, reviews and CI.',
        },
        {
          q: 'Can you help our team work with AI?',
          a: 'Yes. I have led teams of up to 5 engineers and bring Claude Code and GitHub Copilot into how teams build.',
        },
      ],
    },
    close: {
      h2: 'Book a call about your project',
      line: 'Remote from Bogotá, Colombia, on U.S. hours, in English or Spanish.',
    },
    footer: {
      lede: 'Full-stack engineer who builds AI into your product.',
      cols: [
        {
          title: 'Services',
          links: [
            { label: 'Agents and RAG', href: '#services' },
            { label: 'Medical agent', href: '#work' },
          ],
        },
        {
          title: 'Process',
          links: [
            { label: 'How it runs', href: '#process' },
            { label: 'Experience', href: '#experience' },
          ],
        },
        {
          title: 'Blog',
          links: [
            { label: 'Posts', href: '/blog' },
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/@luisandrademe',
            },
          ],
        },
        {
          title: 'Contact',
          links: [
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/luisandrademe',
            },
            { label: 'CV (PDF)', href: '/cv/luis-andrade-ai-engineer.pdf' },
          ],
        },
      ],
      legal: 'Luis Andrade',
      marks: 'Product names and logos are trademarks of their owners',
    },
    blog: {
      title: 'Blog: posts on React, Node.js and AI, by Luis Andrade',
      description:
        'Tutorials in Spanish on React, Next.js, Node.js and AI tools, written by Luis Andrade.',
      h1: 'Posts on React, Node.js and AI',
      lead: 'Tutorials in Spanish from nine years of building production software.',
      search: 'Search by title',
      searchButton: 'Search posts',
      all: 'All',
      tagsLabel: 'Tags',
      none: 'No post matches that search. Try another word or tag.',
      clear: 'Show all posts',
      back: 'All posts',
      readPost: 'Read the post',
      count: (n) => (n === 1 ? '1 post' : `${n} posts`),
    },
  },
  es: {
    meta: {
      title:
        'Luis Andrade: ingeniero full-stack freelance para IA en tu producto',
      description:
        'Ingeniero full-stack freelance en Bogotá. Construyo tu producto y la IA dentro de él: agentes de chat y voz, búsqueda RAG y funciones con LLM.',
    },
    nav: {
      services: 'Servicios',
      work: 'Proyecto',
      process: 'Proceso',
      blog: 'Blog',
      other: 'English',
      otherLabel: 'View in English',
      menu: 'Menú',
      skip: 'Ir al contenido',
    },
    book: 'Agendar una llamada',
    hero: {
      h1: 'Ingeniero full-stack que integra IA en tu producto',
      lead: 'Construyo la app de punta a punta y la IA dentro de ella: agentes de chat y voz, respuestas desde tus propios documentos (RAG) y funciones con LLM, para equipos de EE. UU. y LATAM. Un agente que construí atiende más de 1.200 conversaciones al mes.',
      second: 'Ver el agente médico',
      label:
        'Un chat del sitio donde el agente de la clínica mueve el control de un paciente a un horario libre',
    },
    services: {
      h2: 'Servicios de agentes, RAG y apps full-stack',
      line: 'Tres tipos de proyecto, en Python y TypeScript, sobre tus propios datos y herramientas.',
      rows: [
        {
          name: 'Agentes de chat y voz',
          line: 'Agentes que agendan citas, responden preguntas y venden tu catálogo, en la web o por teléfono.',
          value: 'LangChain, MCP',
        },
        {
          name: 'RAG y funciones con LLM',
          line: 'Respuestas basadas en tus documentos, con evals que muestran cuándo un cambio las empeora.',
          value: 'Postgres, evals',
        },
        {
          name: 'MVPs full-stack',
          line: 'La app web, la API y la nube que necesita la IA, con Next.js, NestJS y AWS.',
          value: 'Next.js, NestJS',
        },
      ],
      link: 'Ver cómo va un proyecto',
      diagram: {
        layout: 'lanes',
        ground: 'none',
        motion: { pulse: 'none' },
        alt: 'Un mensaje del cliente llega a tu agente, que responde con fuentes, agenda la cita y registra el caso en tu app.',
        input: {
          label: 'Mensaje',
          icon: 'ui:message-square',
          sub: 'Web, chat, teléfono',
        },
        core: { label: 'Tu agente', icon: 'langchain' },
        lanes: [
          {
            label: 'Respuesta',
            icon: 'postgres',
            done: true,
            sub: 'De tus docs',
          },
          {
            label: 'Cita',
            icon: 'ui:calendar-check',
            done: true,
            sub: 'Tu calendario',
          },
          { label: 'Caso', icon: 'nestjs', done: true, sub: 'Tu API' },
        ],
      },
    },
    work: {
      h2: 'Un agente de voz y chat para un centro médico',
      line: 'En producción atiende más de 1.200 conversaciones al mes y ha agendado o movido más de 400 citas con 98% de acierto.',
      voice: {
        title: 'Contesta el teléfono de la clínica',
        line: 'Voz a texto, herramientas MCP y texto a voz sobre FreePBX: quien llama agenda o mueve su cita hablando.',
        status: 'En llamada',
        agent: 'Asistente de la clínica',
        with: 'con un paciente',
        caption: 'El jueves a las 4:30 está libre. ¿Te la agendo?',
        label:
          'Una llamada con el agente de voz de la clínica ofreciendo un horario libre',
      },
      chat: {
        agent: 'Asistente de la clínica',
        online: 'En línea',
        day: 'Hoy, 9:41',
        q: '¿Puedo pasar mi control a la próxima semana?',
        a: 'Sí. Hay espacio el martes a las 9:00 y el jueves a las 4:30.',
        aBold: '¿Cuál te sirve?',
        src1: 'Citas',
        src2: 'Agenda de la clínica',
        reply: 'El martes, por favor.',
        done: 'Listo. Tu control quedó agendado el martes a las 9:00.',
        thanks: 'Perfecto, gracias.',
        input: 'Escribe un mensaje',
      },
      calendar: {
        title: 'Mantiene llena la agenda de la clínica',
        line: 'RAG sobre los servicios de la clínica en Postgres. Los dos agentes bajaron el trabajo operativo un 78%.',
        month: 'Noviembre',
        year: '2026',
        range: '16 – 20 nov',
        dow: ['Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sá', 'Do'],
        ev: [
          { name: 'Control', line: 'Agendado por teléfono', value: '16' },
          { name: 'Resultados', line: 'Movido en el chat', value: '18' },
          { name: 'Limpieza', line: 'Agendada en el chat', value: '20' },
        ],
        label:
          'La agenda de una semana de la clínica con citas que los agentes agendaron y movieron',
      },
    },
    process: {
      h2: 'Cómo va un proyecto',
      steps: [
        {
          title: 'Una llamada para definir el trabajo',
          line: 'Revisamos la tarea, los datos que necesita y los sistemas a los que debe llegar, y acordamos una primera versión.',
        },
        {
          title: 'Un prototipo con tus datos',
          line: 'El agente corre pronto sobre tus documentos y herramientas reales: evalúas respuestas reales en vez de diapositivas.',
        },
        {
          title: 'Evals y luego producción',
          line: 'Cada cambio pasa por un set de pruebas con conversaciones reales antes de llegar a tus usuarios.',
        },
      ],
      checklist: {
        title: 'Alcance de la primera versión',
        count: '3 de 5',
        items: [
          'La tarea que asume el agente',
          'Los datos que lee',
          'Los sistemas a los que llega',
          'Qué es una respuesta correcta',
          'La primera versión, acordada',
        ],
        label:
          'Un checklist de alcance: la tarea, los datos, los sistemas, la prueba de éxito y la primera versión',
      },
      files: {
        status: '5 fuentes leídas',
        reading: 'Leyendo {n} de {total}',
        label: 'El agente leyendo los documentos y tablas de una clínica',
        items: [
          { name: 'Servicios y precios', kind: 'Google Sheets' },
          { name: 'Reglas de agenda', kind: 'Google Docs' },
          { name: 'Centro de ayuda', kind: 'Notion' },
          { name: 'Citas', kind: 'PostgreSQL' },
          { name: 'Preguntas de ingreso', kind: 'Markdown' },
        ],
      },
      term: {
        label:
          'Una corrida de evals donde pasan todas las pruebas de conversación',
        files: '4 de 4 suites',
        passed: 'pasaron',
        tests: 'Casos',
        done: 'Listo',
      },
    },
    experience: {
      h2: '9 años en producción',
      muted: 'Remoto para equipos de EE. UU. y LATAM desde 2017.',
      rows: [
        {
          name: 'BairesDev',
          line: 'Analítica en Python y una librería de UI',
          value: '2024–2026',
        },
        {
          name: 'Kualty',
          line: 'Constructor low-code, CRM y CLI',
          value: '2023',
        },
        {
          name: 'Treinta',
          line: 'Lideré microfrontends Next.js y APIs NestJS',
          value: '2022–2023',
        },
        {
          name: 'Rootstack',
          line: 'Geolocalización en vivo y APIs en Lambda',
          value: '2021–2022',
        },
        {
          name: 'IMUKO',
          line: 'Postura en vivo con datos de sensores',
          value: '2021–2022',
        },
        {
          name: 'buenaPeople',
          line: 'Líder técnico de 5 desarrolladores',
          value: '2019–2020',
        },
      ],
      cv: 'Descargar mi CV',
      toolsLabel: 'Herramientas con las que trabajo',
      tools: tools(true),
    },
    writing: {
      h2: 'Posts sobre React, Node.js e IA',
      line: 'Escribo tutoriales y publico videos sobre Claude Code y Node.js en YouTube.',
      link: 'Leer el blog',
      empty: 'Pronto habrá posts nuevos.',
      lang: 'En español',
    },
    faq: {
      h2: 'Preguntas antes de agendar',
      line: 'Lo que suele surgir antes de una primera llamada.',
      link: 'Agendar una llamada',
      items: [
        {
          q: '¿Qué pasa en la llamada de 15 minutos?',
          a: 'Revisamos la tarea, los datos que necesita y los sistemas a los que debe llegar. Sales sabiendo si encajo y cómo podría ser una primera versión.',
        },
        {
          q: '¿Cuándo vemos algo funcionando?',
          a: 'El primer hito es un prototipo con tus documentos y herramientas reales: evalúas respuestas reales en vez de diapositivas.',
        },
        {
          q: '¿Y si el agente se equivoca?',
          a: 'Cada cambio pasa por un set de pruebas con conversaciones reales antes de llegar a tus usuarios. El agente del centro médico tiene 98% de acierto.',
        },
        {
          q: '¿Puedes trabajar en nuestro código?',
          a: 'Sí. Escribo Python y TypeScript (Node.js, NestJS, Next.js, React) y me sumo a tu repo, tus revisiones y tu CI.',
        },
        {
          q: '¿Puedes ayudar a nuestro equipo a trabajar con IA?',
          a: 'Sí. He liderado equipos de hasta 5 ingenieros y llevo Claude Code y GitHub Copilot a la forma de construir de los equipos.',
        },
      ],
    },
    close: {
      h2: 'Agenda una llamada sobre tu proyecto',
      line: 'Remoto desde Bogotá, Colombia, en horario de EE. UU., en español o inglés.',
    },
    footer: {
      lede: 'Ingeniero full-stack que integra IA en tu producto.',
      cols: [
        {
          title: 'Servicios',
          links: [
            { label: 'Agentes y RAG', href: '#services' },
            { label: 'Agente médico', href: '#work' },
          ],
        },
        {
          title: 'Proceso',
          links: [
            { label: 'Cómo funciona', href: '#process' },
            { label: 'Experiencia', href: '#experience' },
          ],
        },
        {
          title: 'Blog',
          links: [
            { label: 'Posts', href: '/blog' },
            {
              label: 'YouTube',
              href: 'https://www.youtube.com/@luisandrademe',
            },
          ],
        },
        {
          title: 'Contacto',
          links: [
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/in/luisandrademe',
            },
            { label: 'CV (PDF)', href: '/cv/luis-andrade-ai-engineer.pdf' },
          ],
        },
      ],
      legal: 'Luis Andrade',
      marks: 'Los nombres y logos de productos son marcas de sus dueños',
    },
    blog: {
      title: 'Blog: posts sobre React, Node.js e IA, por Luis Andrade',
      description:
        'Tutoriales sobre React, Next.js, Node.js y herramientas de IA, escritos por Luis Andrade.',
      h1: 'Posts sobre React, Node.js e IA',
      lead: 'Tutoriales a partir de nueve años construyendo software en producción.',
      search: 'Buscar por título',
      searchButton: 'Buscar posts',
      all: 'Todos',
      tagsLabel: 'Etiquetas',
      none: 'Ningún post coincide con esa búsqueda. Prueba otra palabra o etiqueta.',
      clear: 'Ver todos los posts',
      back: 'Todos los posts',
      readPost: 'Leer el post',
      count: (n) => (n === 1 ? '1 post' : `${n} posts`),
    },
  },
};
