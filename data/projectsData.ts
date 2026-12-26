interface Project {
  title: string
  description: string
  imgSrc?: string
  href?: string
}

const projectsData: Project[] = [
  {
    title: 'Dashboardy gminy Ozimek',
    description:
      'Pogoda, jakość powietrza, stany wód, ostrzeżenia IMGW i terminy odbioru odpadów dla Ozimka i 13 sołectw.',
    imgSrc: '/static/images/szczedrzyk-dash.png',
    href: 'https://strzelcu.github.io/gmina-ozimek/',
  },
  {
    title: 'MacBurner Live',
    description:
      'Przeglądarkowa gra zręcznościowa w stylu retro. Przeskakuj przeszkody i spalaj burgery w biegu.',
    imgSrc: '/static/images/macburner-live.jpg',
    href: 'https://strzelcu.github.io/mac-burner/',
  },
  {
    title: 'Karmnikowe perypetie',
    description:
      'Przez rok kamera Birdfy podglądała gości mojego karmnika. Zobacz, kto wpadał po ziarno, kto rozpychał się przy misce i kto zajrzał prosto w obiektyw.',
    imgSrc: '/static/images/lovely-birds.webp',
    href: 'https://strzelcu.github.io/lovely-birds/',
  },
]

export default projectsData
