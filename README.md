lelouch.site

my personal page. vite, react and tailwind.

run it

  npm install
  npm run dev
  npm run build     output goes to dist/

edit it

  everything personal is in src/config.js
  art is in public/art, cursor is public/cursor.cur
  public/og.png is the link preview image
  public/tab.json is the tab title and the comeback messages
  public/icon-*.png are the tab icons

music

  streams from soundcloud's embedded player.
  change the song in src/config.js

deploy

  pushing to main builds and publishes to github pages (.github/workflows/pages.yml)
  first time: settings, pages, source: github actions

outside services (no api keys needed)

  discord presence    api.lanyard.rest, join discord.gg/lanyard first
  repos and profile   api.github.com, cached 30 minutes
  contribution count  github-contributions-api.jogruber.de
  music               w.soundcloud.com
  snake               raw.githubusercontent.com, from my profile repo
  avatar              avatars.githubusercontent.com and cdn.discordapp.com
