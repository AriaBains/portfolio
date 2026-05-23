const PROJECTS = [
  {
    id: "laravel-expense-tracker",
    title: "Full-Stack Expense Tracker",
    type: "Full-Stack / UI / UX Design",
    /* shortDesc: "Dual-implementation: Laravel REST API + vanilla JS with IndexedDB for offline-first capability.", */
    shortDesc: "A full-stack Expense Tracker built with Laravel and vanilla JS.",
    tags: ["Laravel", "PHP", "Eloquent ORM", "REST API", "Vanilla JS", "Chart.js", "MySQL"],
    repo: "https://github.com/AriaBains/expense-tracker",
    images: [],
    description: `A learning project about how Laravel works and to understand the patterns frameworks like React hide behind abstactions.`,
    sections: [
      /* {
        heading: "Dual implementation rationale",
        body: `The project runs two parallel implementations: a Laravel API serving authenticated JSON endpoints, and a client-side layer that caches data in IndexedDB so the app remains functional offline. Sync happens on reconnect via a queue of pending mutations.`
      }, */
      {
        heading: "Backend design",
        body: `Laravel Policies handle authorization at the model level - each user can only read and write their own records. The API uses separate guards for web and API contexts. Eloquent relationships model users, categories, and transactions with scoped queries to prevent cross-user data leaks.`
      },
      {
        heading: "Frontend Architecture",
        body: "Designed a custom in-memory cache data-structure for the incoming data for fast rendering, sorting, filtering and searching. Removes the need for re-fetching or re-querying DOM. <br>Also architected classes (Transaction, Category) that acts as an API facades and handles all caching and sorting logic internally, hidden behind abstract methods."
      },
      {
        heading: "Dynamic Error Handling",
        body: "Implemented dynamic error handling for frontend in forms, driven by naming conventions between input fields and error elements. Requires no hardcoded input field refrences and works regardless of form structure."
      },
    ]
  },
  {
    id: "php-backend",
    title: "Raw PHP Backend System",
    type: "Backend",
    shortDesc: "Token-based auth, RBAC, and cart logic - built from scratch without frameworks.",
    tags: ["PHP", "MySQL", "Token Auth", "RBAC", "REST API"],
    repo: "https://github.com/AriaBains/skydash-free",
    description: `A full backend system written in raw PHP - no frameworks. The goal was to understand exactly what happens beneath the abstractions before reaching for them.`,
    sections: [
      {
        heading: "Auth & access control",
        body: `Implemented a basic Role Based Access Control (RBAC), and auth checks on every page. Users can only see and edit/delete their own info/data, and admins can edit/delete any user and their own info/data.`
      },
      {
        heading: "Key decisions",
        body: `Chose to avoid ORMs to understand raw SQL joins and indexing. Password reset uses a one-time token with a 15-minute expiry window, hashed on storage. Cart logic is handled server-side to prevent client-side tampering. A custom utility library handles response formatting, validation, and pagination uniformly across endpoints.`
      },
      {
        heading: "What I would Improve.",
        body: "I have learned much more since this project, these are the things I would improve -<br><span class=\"detail-section-body-subheading\">Adding a router to the website</span>This would create clean URLs and provide a single entry point to the website.<br>It would also provide global auth checks instead of checking on every page.<br>Separating backend and frontend logic entirely would improve development and maintainance."
      }
    ]
  },
  {
    id: "uiux-design",
    title: "UI/UX Design System",
    type: "UI / UX Design",
    shortDesc: "A pet app designed and prototyped in figma.",
    tags: ["Figma", "UI / UX Design", "Prototyping"],
    webLink: 'https://www.figma.com/design/sNC5OS35OgVGsINje8yvqp/Pawpoint?node-id=30-42&t=O0fPn0AWwj4wYELb-1',
    webName: 'Pawpoint',
    description: `A Figma-based design system built to bridge the gap between design and implementation - components are structured to mirror how a developer would build them.`,
    sections: [
      {
        heading: "Design philosophy",
        body: `Components are designed with constraints that reflect real CSS - spacing uses an 8pt grid, type scales follow a modular ratio. But there are many details that are not yet designed, like button states and few pages. This could lead to the developers having to fill in the gaps, that could lead to inconsistent design.`
      },
    ]
  }
];
