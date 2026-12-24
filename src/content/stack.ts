export interface StackItem {
  name: string;
  detail: string;
  /** Left out where counting years says little. */
  years?: number;
  /** Inner markup of a 28×28 stroked SVG. */
  glyph: string;
}

export interface StackCategory {
  label: string;
  items: readonly StackItem[];
}

export const STACK: readonly StackCategory[] = [
  {
    label: 'Languages',
    items: [
      {
        name: 'JavaScript',
        detail: 'ES2015+, async, modern runtimes',
        years: 10,
        glyph:
          '<path d="M11 5c-3 0-3 3-3 4s0 3-2 4 2 0 2 4 0 6 3 6"/> <path d="M17 5c3 0 3 3 3 4s0 3 2 4-2 0-2 4 0 6-3 6"/>',
      },
      {
        name: 'TypeScript',
        detail: 'advanced types, infer, branded types',
        years: 7,
        glyph:
          '<rect x="4" y="4" width="20" height="20" rx="1.5"/> <path d="M9 12h8"/> <path d="M13 12v9"/> <path d="M22 14c-1-1-2-1-3-1s-2 .5-2 1.5.8 1.3 2 1.7 3 .8 3 2.3-1.3 2.5-3 2.5-3-1-3-1"/>',
      },
      {
        name: 'Python',
        detail: 'scripting, data, automation, ML',
        years: 5,
        glyph:
          '<path d="M14 4c-4 0-6 1.5-6 4v3h8"/> <path d="M8 11h12c2 0 3 1.5 3 4s-1 4-3 4h-3"/> <path d="M14 24c4 0 6-1.5 6-4v-3h-8"/> <path d="M20 17H8c-2 0-3-1.5-3-4s1-4 3-4h3"/> <circle cx="11" cy="7" r=".7" fill="currentColor"/> <circle cx="17" cy="21" r=".7" fill="currentColor"/>',
      },
      {
        name: 'Go',
        detail: 'concurrency, high-performance services',
        years: 3,
        glyph:
          '<path d="M3 11h7"/><path d="M2 14h6"/><path d="M3 17h7"/> <circle cx="18" cy="14" r="6"/> <circle cx="16" cy="13" r="1" fill="currentColor"/>',
      },
    ],
  },
  {
    label: 'Backend & API',
    items: [
      {
        name: 'Node.js',
        detail: 'event-loop, streams, perf tuning',
        years: 9,
        glyph:
          '<path d="M14 3l9 5v12l-9 5-9-5V8z"/> <path d="M11 11v4c0 1.5 1 2.5 2.5 2.5S16 16.5 16 15v-4"/>',
      },
      {
        name: 'NestJS',
        detail: 'modules, DI, typed microservices',
        years: 5,
        glyph: '<path d="M14 3l11 19H3z"/> <path d="M14 11l5 9h-10z"/>',
      },
      {
        name: 'Django',
        detail: 'ORM, admin, batteries included',
        years: 4,
        glyph:
          '<path d="M9 4v20"/> <path d="M9 8h5c3 0 5 2.5 5 6s-2 6-5 6H9"/> <path d="M22 4v6"/><path d="M22 13v1"/>',
      },
      {
        name: 'REST · GraphQL',
        detail: 'API design, contract-first',
        years: 8,
        glyph:
          '<circle cx="6" cy="14" r="2.5"/> <circle cx="14" cy="6" r="2.5"/> <circle cx="22" cy="14" r="2.5"/> <circle cx="14" cy="22" r="2.5"/> <path d="M8 13l4-5"/><path d="M16 8l5 4"/><path d="M21 16l-5 4"/><path d="M12 20l-4-4"/>',
      },
      {
        name: 'OOP · DDD',
        detail: 'aggregates, bounded contexts',
        years: 8,
        glyph:
          '<path d="M14 3l9 5v12l-9 5-9-5V8z"/> <path d="M5 8l9 5 9-5"/><path d="M14 13v12"/>',
      },
    ],
  },
  {
    label: 'Data & Cloud',
    items: [
      {
        name: 'PostgreSQL',
        detail: 'indexing, jsonb, query plans',
        years: 9,
        glyph:
          '<ellipse cx="14" cy="6" rx="9" ry="3"/> <path d="M5 6v16c0 1.7 4 3 9 3s9-1.3 9-3V6"/> <path d="M5 12c0 1.7 4 3 9 3s9-1.3 9-3"/> <path d="M5 18c0 1.7 4 3 9 3s9-1.3 9-3"/>',
      },
      {
        name: 'AWS',
        detail: 'Lambda, ECS, S3, RDS, IAM',
        years: 7,
        glyph:
          '<path d="M7 14a4 4 0 014-4 5 5 0 019.5 1.5A3.5 3.5 0 0121 18H8a4 4 0 01-1-4z"/> <path d="M5 22q2-1.5 4 0t4 0t4 0t4 0t4 0"/>',
      },
      {
        name: 'Databricks',
        detail: 'PySpark, SQL, data pipelines',
        glyph:
          '<path d="M4 9l10-5 10 5-10 5z"/> <path d="M4 14l10 5 10-5"/> <path d="M4 19l10 5 10-5"/>',
      },
      {
        name: 'Microsoft Azure',
        detail: 'managed services, AI Foundry',
        glyph:
          '<path d="M12 5h5l7 18h-6z"/> <path d="M12 5L5 21h5l2-5"/> <path d="M12 16l8 7"/>',
      },
      {
        name: 'Serverless',
        detail: 'edge runtimes, event-driven',
        years: 5,
        glyph: '<path d="M16 3l-8 13h6l-2 9 8-13h-6z"/>',
      },
      {
        name: 'Kafka',
        detail: 'streaming, event sourcing',
        years: 4,
        glyph:
          '<circle cx="14" cy="6" r="2.5"/> <circle cx="6" cy="20" r="2.5"/> <circle cx="22" cy="20" r="2.5"/> <path d="M14 9v4"/><path d="M14 13l-6 5"/><path d="M14 13l6 5"/>',
      },
      {
        name: 'Redis',
        detail: 'cache, queues, pub/sub',
        years: 6,
        glyph:
          '<ellipse cx="14" cy="7" rx="9" ry="3"/> <path d="M5 7v6c0 1.7 4 3 9 3s9-1.3 9-3V7"/> <path d="M5 14v6c0 1.7 4 3 9 3s9-1.3 9-3v-6"/>',
      },
    ],
  },
  {
    label: 'DevOps & Tooling',
    items: [
      {
        name: 'Docker',
        detail: 'multi-stage, layer caching',
        years: 8,
        glyph:
          '<rect x="4" y="13" width="3" height="3"/> <rect x="8" y="13" width="3" height="3"/> <rect x="12" y="13" width="3" height="3"/> <rect x="8" y="9" width="3" height="3"/> <rect x="12" y="9" width="3" height="3"/> <rect x="12" y="5" width="3" height="3"/> <path d="M3 17q2 3 7 3h6c4 0 7-2 8-6-1-1-3-1-4 0"/>',
      },
      {
        name: 'Kubernetes',
        detail: 'helm, operators, autoscaling',
        years: 5,
        glyph:
          '<circle cx="14" cy="14" r="9"/> <circle cx="14" cy="14" r="3"/> <path d="M14 5v3"/><path d="M14 20v3"/> <path d="M5 14h3"/><path d="M20 14h3"/> <path d="M7.5 7.5l2.1 2.1"/><path d="M18.4 18.4l2.1 2.1"/> <path d="M7.5 20.5l2.1-2.1"/><path d="M18.4 9.6l2.1-2.1"/>',
      },
      {
        name: 'CI/CD',
        detail: 'GitHub Actions, GitLab, ArgoCD',
        years: 8,
        glyph:
          '<path d="M5 14a9 9 0 0115-6.5"/> <path d="M23 14a9 9 0 01-15 6.5"/> <path d="M16 4l4 3-4 3"/> <path d="M12 24l-4-3 4-3"/>',
      },
      {
        name: 'Terraform',
        detail: 'IaC, modules, state management',
        years: 6,
        glyph:
          '<path d="M5 4v8l7 4V8z"/> <path d="M13 9v8l7 4V13z"/> <path d="M13 18v6l7-4"/> <path d="M5 13v6l7 4v-6"/>',
      },
      {
        name: 'Observability',
        detail: 'Prometheus, Grafana, OpenTelemetry',
        years: 5,
        glyph:
          '<path d="M3 20l5-7 4 3 6-9 4 6"/> <circle cx="20" cy="20" r="3"/> <path d="M22 22l3 3"/>',
      },
    ],
  },
  {
    label: 'AI, Agents & Coding Agents',
    items: [
      {
        name: 'Coding agents',
        detail: 'Claude, GitHub Copilot',
        glyph:
          '<rect x="3" y="5" width="22" height="18" rx="2"/> <path d="M8 11l4 3-4 3"/> <path d="M14 18h6"/>',
      },
      {
        name: 'AI agents',
        detail: 'Microsoft Copilot Studio, Azure AI Foundry',
        glyph:
          '<rect x="6" y="10" width="16" height="12" rx="3"/> <path d="M14 10V6"/> <circle cx="14" cy="4.5" r="1.5"/> <circle cx="11" cy="16" r="1" fill="currentColor"/> <circle cx="17" cy="16" r="1" fill="currentColor"/> <path d="M3 15v3"/><path d="M25 15v3"/>',
      },
      {
        name: 'LLM systems',
        detail: 'evaluation, guardrails, costs',
        glyph:
          '<path d="M12 4l2.2 6.8L21 13l-6.8 2.2L12 22l-2.2-6.8L3 13l6.8-2.2z"/> <path d="M22 4v5"/><path d="M19.5 6.5h5"/> <path d="M22 20v4"/><path d="M20 22h4"/>',
      },
    ],
  },
];

export const ALSO_TOUCHED = [
  'React',
  'Next.js',
  'RabbitMQ',
  'MongoDB',
  'gRPC',
  'Bash',
  'Nginx',
  'Linux',
  'Pulumi',
  'Playwright',
] as const;
