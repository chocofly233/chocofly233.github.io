interface Profile {
  name: string
  email: string
  githubUsername: string
  avatarUrl: string
  focus: string
}

// Fill these in with the details you want to display publicly.
export const profile: Profile = {
  name: '',
  email: 'chocofly2233@gmail.com',
  githubUsername: 'chocofly233',
  avatarUrl: 'https://avatars.githubusercontent.com/u/145920259?v=4&s=256',
  focus: 'Focused on Embodied AI & RL.'
}

export const education = [
  {
    logo: '/images/education/xidian.webp',
    zh: { school: '西安电子科技大学', program: '电子信息工程 · 本科', period: '2022–2026' },
    en: { school: 'Xidian University', program: 'Electronic Information Engineering · Undergraduate', period: '2022–2026' }
  },
  {
    logo: '/images/education/tianjin.webp',
    zh: { school: '天津大学', program: '软件工程 · 硕士', period: '2026–至今' },
    en: { school: 'Tianjin University', program: 'Software Engineering · Master’s', period: '2026–Present' }
  }
]
