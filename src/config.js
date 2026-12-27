// everything personal lives here. edit this file, nothing else.
export const CONFIG = {
  // identity
  username: 'dekronite',
  bio: [
    'i mess with low level stuff and game dev',
    'mostly c and rust on linux (nixos mostly)',
    'number1 lelouch glazer',
  ],
  avatarUrl: 'https://avatars.githubusercontent.com/u/200502339?v=4',
  location: '', // e.g. 'england'. public, so leave empty to show only the time
  timezone: 'Europe/London',
  status: 'probably compiling something', // shown when discord presence is unavailable
  badges: [
    { label: 'developer', icon: 'code' },
    { label: 'linux user', icon: 'terminal' },
    { label: 'open source', icon: 'branch' },
  ],

  // look and sound
  entryGate: true,
  backgroundUrl: '', // '' = animated gradient, or '/bg.jpg', '/bg.mp4', '/bg.webm'
  audioUrl: 'synth', // 'synth' = built in drone, '/track.mp3' = your file, '' = no sound

  // discord
  discordId: '549560988140175370',
  discordHandle: '', // your @handle. if empty, copy gives the profile link

  // github
  githubUsername: 'dekronite',
  featuredRepos: ['flint'], // shown first, in this order
  maxRepos: 6,
  // third party service for the contribution grid. '' turns it off
  contributionsApi: 'https://github-contributions-api.jogruber.de/v4/',

  // link rows. icon: github, discord, mail, globe
  // add copy: 'text' for a copy button
  links: [
    { label: 'github', detail: '@dekronite', icon: 'github', url: 'https://github.com/dekronite', copy: 'dekronite' },
    { label: 'flint', detail: 'my terminal code editor', icon: 'globe', url: 'https://github.com/dekronite/flint' },
    // { label: 'email', detail: 'you@example.com', icon: 'mail', url: 'mailto:you@example.com', copy: 'you@example.com' },
  ],

  // seo and link embeds
  siteUrl: 'https://lethargic.site', // no trailing slash
  title: 'dekronite',
  description: 'low level stuff, game dev and linux.',
  themeColor: '#c0344d', // colour bar on discord embeds
}
