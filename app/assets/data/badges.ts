import javascriptIcon from '@/assets/icons/javascript.webp'
import htmlIcon from '@/assets/icons/html.webp'
import cssIcon from '@/assets/icons/css.webp'
import pythonIcon from '@/assets/icons/python.webp'
import cppIcon from '@/assets/icons/cpp.webp'
import csIcon from '@/assets/icons/cs.webp'
import vueIcon from '@/assets/icons/vue.webp'
import typescriptIcon from '@/assets/icons/typescript.webp'
import swiftIcon from '@/assets/icons/swift.webp'
import swiftUIIcon from '@/assets/icons/swiftui.webp'
import markdownIcon from '@/assets/icons/markdown.png'
import bashIcon from '@/assets/icons/bash.webp'
import dockerIcon from '@/assets/icons/docker.webp'
import terraformIcon from '@/assets/icons/terraform.png'
import pytorchIcon from '@/assets/icons/pytorch.png'
import reactIcon from '@/assets/icons/react.webp'
import nuxtIcon from '@/assets/icons/nuxt.webp'
import zshIcon from '@/assets/icons/zsh.webp'
import nodejsIcon from '@/assets/icons/nodejs.svg'
import huggingfaceIcon from '@/assets/icons/huggingface.svg'
import jupyternotebookIcon from '@/assets/icons/jupyter.webp'
import awsIcon from '@/assets/icons/aws.svg'
import azureIcon from '@/assets/icons/azure.svg'
import postgresqlIcon from '@/assets/icons/postgresql.svg'

export interface Badge {
  name: string
  icon?: string
  title?: string
}

// Language badge dictionary
export const b = {
  javascript: {
    name: 'JavaScript',
    icon: javascriptIcon,
    title: 'JavaScript',
  },
  html: {
    name: 'HTML',
    icon: htmlIcon,
    title: 'HTML',
  },
  css: {
    name: 'CSS',
    icon: cssIcon,
    title: 'CSS',
  },
  python: {
    name: 'Python',
    icon: pythonIcon,
    title: 'Python',
  },
  cpp: {
    name: 'C++',
    icon: cppIcon,
    title: 'C++',
  },
  cs: {
    name: 'C#',
    icon: csIcon,
    title: 'C#',
  },
  vue: {
    name: 'Vue.js',
    icon: vueIcon,
    title: 'Vue.js',
  },
  typescript: {
    name: 'TypeScript',
    icon: typescriptIcon,
    title: 'TypeScript',
  },
  swift: {
    name: 'Swift',
    icon: swiftIcon,
    title: 'Swift',
  },
  swiftui: {
    name: 'SwiftUI',
    icon: swiftUIIcon,
    title: 'SwiftUI',
  },
  markdown: {
    name: 'Markdown',
    icon: markdownIcon,
    title: 'Markdown',
  },
  bash: {
    name: 'Bash',
    icon: bashIcon,
    title: 'Bash',
  },
  docker: {
    name: 'Docker',
    icon: dockerIcon,
    title: 'Docker',
  },
  terraform: {
    name: 'Terraform',
    icon: terraformIcon,
    title: 'Terraform',
  },
  pytorch: {
    name: 'PyTorch',
    icon: pytorchIcon,
    title: 'PyTorch',
  },
  react: {
    name: 'React',
    icon: reactIcon,
    title: 'React',
  },
  nuxt: {
    name: 'Nuxt.js',
    icon: nuxtIcon,
    title: 'Nuxt.js',
  },
  zsh: {
    name: 'Zshell',
    icon: zshIcon,
    title: 'Zshell',
  },
  nodejs: {
    name: 'Node.js',
    icon: nodejsIcon,
    title: 'Node.js',
  },
  huggingface: {
    name: 'Hugging Face',
    icon: huggingfaceIcon,
    title: 'Hugging Face',
  },
  jupyter: {
    name: 'Jupyter Notebook',
    icon: jupyternotebookIcon,
    title: 'Jupyter Notebook',
  },
  aws: {
    name: 'AWS',
    icon: awsIcon,
    title: 'AWS',
  },
  azure: {
    name: 'Azure',
    icon: azureIcon,
    title: 'Azure',
  },
  postgresql: {
    name: 'PostgreSQL',
    icon: postgresqlIcon,
    title: 'PostgreSQL',
  },
}
