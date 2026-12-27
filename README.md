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

music

  streams from soundcloud's embedded player.
  change the song in src/config.js

deploy

  any static host works. build command: npm run build, folder: dist
  set siteUrl in src/config.js to the real domain or link previews break

outside services (no api keys needed)

  discord presence    api.lanyard.rest, join discord.gg/lanyard first
  repos and profile   api.github.com, cached 30 minutes
  contribution count  github-contributions-api.jogruber.de
  music               w.soundcloud.com
  snake               raw.githubusercontent.com, from my profile repo
  avatar              avatars.githubusercontent.com and cdn.discordapp.com
