type CaseStudy = { title: string; where: string; problem?: string; work: string; result?: string }

export const powers = [
  { title: 'Architect', text: 'System design, APIs and data models that hold up as they grow.' },
  { title: 'Build', text: 'Backends and AI features in Python and TypeScript.' },
  { title: 'Operate', text: 'Kubernetes, infrastructure as code, observability and security.' },
  { title: 'Lead', text: 'Hiring, mentoring and teams that ship every week.' },
]

export const pillars = [
  {
    title: 'Backend engineering',
    text: 'APIs and services that stay fast: system design, data modelling, caching, query tuning and event-driven systems.',
    skills: ['Python', 'TypeScript', 'Django', 'FastAPI', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Kafka', 'gRPC'],
  },
  {
    title: 'Cloud, DevOps and security',
    text: 'Repeatable infrastructure with monitoring and security scans built in.',
    skills: [
      'Kubernetes',
      'Terraform',
      'Ansible',
      'Helm',
      'AWS',
      'Hetzner',
      'Linux',
      'GitLab CI/CD',
      'GitHub Actions',
      'Argo CD',
      'Prometheus',
      'Grafana',
      'VictoriaMetrics',
      'OpenTelemetry',
      'Trivy',
      'Checkov',
    ],
  },
  {
    title: 'AI engineering',
    text: 'RAG, agentic workflows and AI tools delivered to real users.',
    skills: ['RAG', 'LangChain', 'LangGraph', 'LlamaIndex', 'Bedrock', 'Qdrant', 'MCP', 'n8n'],
  },
  {
    title: 'Technical leadership',
    text: 'Hands-on lead: hiring, mentoring, delivery process and partner conversations.',
    skills: ['System design', 'Code review', 'Mentoring', 'Technical interviews', 'Scrum', 'SOC 2'],
  },
]

export const caseStudies: CaseStudy[] = [
  {
    title: 'Monitoring for every organisation',
    where: 'Abstract Technology',
    problem: 'More than 50 servers had no central monitoring.',
    work: 'Built it with Prometheus, vmagent, vmalert, VictoriaMetrics, Alertmanager and Grafana, including SLA and infrastructure dashboards.',
    result: 'One place to see the health of every server and client website.',
  },
  {
    title: 'A SaaS platform on Kubernetes',
    where: 'edSPIRIT',
    problem: 'Customer applications, each with its own extensions, had to be launched, managed and upgraded.',
    work: 'Led the design and development of a platform for this on multiple Kubernetes clusters.',
    result: 'Customers run and upgrade their instances from one place.',
  },
  {
    title: 'Moving from AWS EKS to Hetzner',
    where: 'edSPIRIT',
    problem: 'Large AWS EKS clusters were expensive.',
    work: 'Migrated them to in-house Kubernetes clusters on Hetzner.',
    result: 'Saved $60K a year.',
  },
  {
    title: 'AI over your own documents',
    where: 'troweb',
    work: 'Built multi-modal RAG pipelines and agentic workflows, served by FastAPI and gRPC services on Kafka and Kubernetes.',
  },
]

export const leadership = [
  { value: '4', text: 'strategic partnerships closed, including the World Health Organization and Eclipse Foundation' },
  { value: '20+', text: 'technical interviews, through a process I built and automated' },
]

export const writing = [
  {
    date: 'April 2026',
    title: 'The hidden problem in GitLab: repository chaos (and how to fix it)',
    url: 'https://medium.com/@emad.ehsanrad/the-hidden-problem-in-gitlab-repository-chaos-and-how-to-fix-it-ce8799849812',
  },
  {
    date: 'April 2026',
    title: 'GitLab merge request approval guard',
    url: 'https://medium.com/@emad.ehsanrad/gitlab-merge-request-approval-guard-6d6ec3bb2544',
  },
  {
    date: 'March 2025',
    title: 'Clean up your GitHub forks',
    url: 'https://medium.com/@emad.ehsanrad/clean-up-your-github-forks-e1865747d41c',
  },
  {
    date: 'July 2024',
    title: 'Painless pauses: the lazy DevOps guide to Kubernetes maintenance pages',
    url: 'https://medium.com/@emad.ehsanrad/painless-pauses-the-lazy-devops-guide-to-kubernetes-maintenance-pages-ece9aceaf02b',
  },
]
