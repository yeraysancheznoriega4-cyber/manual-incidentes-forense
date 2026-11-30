import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'es-ES',
  title: 'Manual DFIR',
  description: 'Manual de respuesta ante incidentes e informática forense',
  base: '/manual-incidentes-forense/',
  lastUpdated: true,
  appearance: 'dark',
  head: [
    ['link', { rel: 'icon', href: '/manual-incidentes-forense/img/hero.webp' }],
    ['meta', { name: 'theme-color', content: '#0b1220' }]
  ],
  themeConfig: {
    logo: '/img/hero.webp',
    search: { provider: 'local' },
    nav: [
      { text: 'Inicio', link: '/' },
      { text: 'Respuesta a incidentes', link: '/respuesta/ciclo-respuesta' },
      { text: 'Informática forense', link: '/forense/adquisicion-evidencias' }
    ],
    sidebar: [
      {
        text: 'Respuesta ante incidentes',
        items: [
          { text: 'Ciclo de respuesta (NIST)', link: '/respuesta/ciclo-respuesta' },
          { text: 'Clasificación y contención', link: '/respuesta/contencion' }
        ]
      },
      {
        text: 'Informática forense',
        items: [
          { text: 'Adquisición de evidencias', link: '/forense/adquisicion-evidencias' },
          { text: 'Análisis de memoria', link: '/forense/analisis-memoria' }
        ]
      }
    ],
    socialLinks: [{ icon: 'github', link: 'https://github.com/yeraysancheznoriega4-cyber/manual-incidentes-forense' }],
    footer: { message: 'Proyecto SMR · Sistemas Operativos en Red', copyright: '© 2026 Yeray Sánchez-Noriega Ceballos' },
    outline: { label: 'En esta página' },
    docFooter: { prev: 'Anterior', next: 'Siguiente' }
  }
})
