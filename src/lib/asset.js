// pages can serve the site from a folder, so public files need the base path in front
export const asset = (path) =>
  path?.startsWith('/') ? import.meta.env.BASE_URL + path.slice(1) : path
