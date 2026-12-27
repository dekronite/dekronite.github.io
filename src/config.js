// everything personal lives here. edit this file, nothing else.
export const CONFIG = {
  // names
  siteName: 'lelouch.site', // big title on the enter screen
  brand: 'lelouch', // top left
  username: 'dekronite',

  // home
  welcome: 'welcome',
  bio: [
    'i mess with low level stuff and game dev',
    'mostly c and rust on linux',
    'number1 lelouch glazer',
  ],

  // about
  about: [
    'i mess with low level stuff and game dev. mostly c and rust on linux, nixos mostly.',
    'right now i am learning c, c#, operating systems and game development, and building flint, a terminal code editor.',
    'i like linux.',
  ],
  stack: ['c', 'c#', 'rust', 'bash', 'linux', 'nixos', 'git', 'vs code'],

  // art (files in public/art)
  art: {
    hero: '/art/hero.webp',
    about: '/art/lelouch.webp',
    projects: '/art/cc.webp',
    contact: '/art/contact.webp',
  },

  // music. leave src empty for a built in generated loop.
  // to use your own, put the file in public/music and set src: '/music/name.mp3'
  tracks: [
    { title: 'still', src: '', notes: [[50, 57, 62, 65], [46, 53, 58, 62], [43, 50, 55, 58], [45, 52, 57, 61]] },
    { title: 'gambit', src: '', notes: [[45, 52, 57, 60], [41, 48, 53, 57], [48, 55, 60, 64], [43, 50, 55, 59]] },
    { title: 'the long night', src: '', notes: [[40, 47, 52, 55], [48, 52, 55, 59], [45, 48, 52, 57], [47, 51, 54, 57]] },
  ],

  // contact
  discordId: '549560988140175370',
  discordHandle: '', // your @handle. if empty, copy gives the profile link
  tiktokUrl: '', // e.g. 'https://www.tiktok.com/@you'

  // github
  githubUsername: 'dekronite',
  avatarUrl: 'https://avatars.githubusercontent.com/u/200502339?v=4',
  featuredRepos: ['flint'], // shown first, in this order
  maxRepos: 8,
  // drawn daily by the action in your profile repo. public/snake.svg is the backup
  snakeUrl: 'https://raw.githubusercontent.com/dekronite/dekronite/main/snake.svg',
  // third party service, used for the contribution count. '' turns it off
  contributionsApi: 'https://github-contributions-api.jogruber.de/v4/',

  // seo and link embeds
  siteUrl: 'https://lethargic.site', // no trailing slash
  title: 'lelouch.site',
  description: 'dekronite. low level stuff, game dev and linux.',
  themeColor: '#d1143c', // colour bar on discord embeds
}
