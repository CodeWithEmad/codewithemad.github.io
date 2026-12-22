import { ResumeData } from '../types/resume'

export const resumeData: ResumeData = {
  education: [
    {
      title: 'B.Sc in Telecommunication Engineering',
      organization: 'Kermanshah University of Technology, Kermanshah, Iran',
      date: 'September 2012 - September 2016',
    },
  ],

  certificates: {
    url: 'https://www.linkedin.com/in/emadehsanrad/details/certifications/',
    items: [
      'Scaling Cloud Native Applications with KEDA, Linux Foundation (2026)',
      'LangChain, LangGraph, DeepAgents, LangChain Academy (2026)',
      'Introduction to Model Context Protocol, Anthropic (2026)',
      'Rancher and Kubernetes Basics, Rancher Academy (2026)',
      'AWS Cloud Practitioner, Amazon Web Services (2025)',
      'Neo4j Certified Professional, Neo4j Graph Academy (2025)',
    ],
  },

  experience: [
    {
      title: 'Technical Lead',
      organization: 'Abstract Technology, Berlin, Germany',
      date: 'July 2025 - Present',
      bulletPoints: [
        'Lead the development and DevOps teams, hands-on: own system design and delivery; ran 20+ technical interviews and automated the interview process.',
        'Moved the team from Kanban-style work to Scrum with weekly planning and deploys, and introduced code reviews to raise code quality.',
        'Took over DevOps: run GDPR-aligned Kubernetes on Hetzner across several clusters, with about 50 client deployments.',
        'Standardized infrastructure with Terraform and Ansible (provisioning, firewalls, volumes, hardening); introduced daily security scans and resolved most findings in inherited systems.',
        'Built central monitoring from scratch (VictoriaMetrics, Alertmanager) where 50+ servers had none; it now monitors 100+ servers and client websites.',
        'Shipped AI tools in the LMS (RAG-based AI Assistant, AI Studio, AI detection, anti-cheating) to every client on an AI-enabled plan.',
        'Closed strategic partnerships with the World Health Organization, Eclipse Foundation, German University of Digital Science and Exasol; run technical sessions and deliver the work, including European Digital Credentials.',
      ],
    },
    {
      group: 'Notion Wave Inc. - Remote, December 2019 - July 2025',
      title: 'Senior Software Engineer',
      organization: 'troweb, AI-powered knowledge management system',
      date: 'January 2024 - July 2025',
      bulletPoints: [
        'Built multi-modal RAG pipelines over user-uploaded documents, plus agentic workflows.',
        'Built FastAPI and gRPC services with event-driven communication on Kafka and Kubernetes.',
        'Worked with compliance teams on SOC 2 Type 2 certification, resulting in a clean audit.',
        'Mentored new engineers through an onboarding program.',
      ],
    },
    {
      group: 'Notion Wave Inc. - Remote, December 2019 - July 2025',
      title: 'Software Engineer',
      organization: 'edSPIRIT, e-learning SaaS platform',
      date: 'November 2021 - January 2024',
      bulletPoints: [
        {
          text: 'Led the design and development of edSPIRIT, a SaaS platform to launch, manage and upgrade custom Open edX instances (plugins, XBlocks) on multiple Kubernetes clusters, adopted by 200+ academic institutions.',
          link: { url: 'https://edspirit.com', text: 'edSPIRIT' },
        },
        'Built a real-time KPI dashboard with OpenTelemetry, Grafana and custom data pipelines, giving the team faster visibility into production issues.',
        'Saved $60K/year by migrating large AWS EKS clusters to in-house Kubernetes clusters on Hetzner.',
      ],
    },
    {
      group: 'Notion Wave Inc. - Remote, December 2019 - July 2025',
      title: 'Software Engineer',
      organization: 'Pubnito, content-based platform',
      date: 'December 2019 - November 2021',
      bulletPoints: [
        'Migrated Docker Compose applications to Kubernetes, making deployments more reliable.',
        'Introduced SSO with Keycloak across products and added multi-tenancy support.',
        {
          text: 'Built a web scraper that fully automated EPUB book creation, replacing about 3 months of planned manual work and supporting a partnership with Rice University.',
          link: { url: 'https://www.rice.edu/', text: 'Rice University' },
        },
      ],
    },
    {
      title: 'Backend Developer',
      organization: 'Arvino, travel and experiences platform',
      date: 'July 2018 - December 2019',
      bulletPoints: [
        'Migrated a large legacy codebase from Python 2 to 3, improving security and performance.',
        'Inherited the platform and made its API much faster with caching, better database queries and best practices.',
        'Built CI/CD pipelines for faster and safer deployments.',
      ],
    },
    {
      title: 'Compulsory Military Service',
      organization: 'Iran',
      date: '2016 - 2018',
      bulletPoints: [],
    },
  ],
}
