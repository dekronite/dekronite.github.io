lethargic.site

my personal page. vite, react and tailwind.

run it

  npm install
  npm run dev
  npm run build     output goes to dist/

edit it

  everything personal is in src/config.js
  background images, video and audio go in public/
  public/og.png is the link preview image, replace it if the name changes

deploy

  any static host works. build command: npm run build, folder: dist
  set siteUrl in src/config.js to the real domain or link previews break

outside services (no api keys needed)

  discord presence   api.lanyard.rest, join discord.gg/lanyard first
  repos and profile  api.github.com, 60 requests an hour per visitor, cached 30 minutes
  contribution grid  github-contributions-api.jogruber.de
  avatar             avatars.githubusercontent.com
