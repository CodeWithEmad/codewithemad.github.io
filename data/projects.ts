import { Project } from '@/types/project'

export const projects: Project[] = [
  {
    title: 'celeroxide',
    description:
      'A fast Prometheus exporter for Celery, written in Rust. A drop-in replacement for celery-exporter, tested side by side with it.',
    image: '/images/projects/celeroxide.jpg',
    technologies: ['Rust', 'Prometheus', 'Celery', 'Redis', 'RabbitMQ'],
    githubUrl: 'https://github.com/CodeWithEmad/celeroxide',
    otherUrls: [
      {
        url: 'https://pypi.org/project/celeroxide/',
        text: 'PyPI',
      },
    ],
  },
  {
    title: 'Maintenance Helm chart',
    description: 'A Helm chart for deploying a maintenance page while swamped by work.',
    image: '/images/projects/maintenance-helm-chart.svg',
    technologies: ['Kubernetes', 'Helm', 'Caddy'],
    githubUrl: 'https://github.com/CodeWithEmad/helm-charts/tree/master/charts/maintenance',
  },
  {
    title: 'GitLab Prometheus Exporter',
    description: 'Prometheus exporter for GitLab governance, access and project metrics.',
    image: '/images/projects/gitlab-prometheus-exporter.png',
    technologies: ['GitLab', 'Prometheus', 'Grafana'],
    githubUrl: 'https://github.com/codeWithEmad/gitlab-prometheus-exporter',
  },
  {
    title: 'GitLab MR Approval extension',
    description:
      'This Extension enforces strict approval rules on GitLab Merge Requests and provides critical warnings when merging into protected branches.',
    image: '/images/projects/gitlab-mr-approval-extension.png',
    technologies: ['GitLab', 'Extension', 'Firefox', 'Chrome'],
    githubUrl: 'https://github.com/codeWithEmad/gitlab-mr-approval-extension',
    otherUrls: [
      {
        url: 'https://chromewebstore.google.com/detail/gitlab-mr-approval-guard/gkkmbokndbfihjbkcfmhmccboleeegjm',
        text: 'Chrome Web Store',
      },
      {
        url: 'https://addons.mozilla.org/en-US/firefox/addon/gitlab-mr-approval-guard/',
        text: 'Firefox Add-ons',
      },
    ],
  },
  {
    title: 'Fork Cleanup',
    description: 'A GitHub CLI extension that helps you clean up your forked repositories.',
    image: '/images/projects/github-cli-extension-fork-cleanup.jpg',
    technologies: ['Go', 'GitHub', 'Extension', 'CLI'],
    githubUrl: 'https://github.com/codeWithEmad/gh-fork-cleanup/',
  },
  {
    title: 'Iranian GitHub',
    description: 'A platform for collecting data related to Iran and hosting Iranian projects.',
    image: '/images/projects/iranian-github.png',
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    liveUrl: 'https://iranian-github.ir',
    githubUrl: 'https://github.com/iranian-github',
  },
  {
    title: 'Apyrat',
    description: 'A simple, yet elegant cli tool to download Aparat videos and playlists.',
    image: '/images/projects/cli-banner.jpg',
    technologies: ['Python', 'click'],
    githubUrl: 'https://github.com/codewithemad/apyrat',
    otherUrls: [
      {
        url: 'https://pypi.org/project/apyrat/',
        text: 'PyPI',
      },
    ],
  },
]
