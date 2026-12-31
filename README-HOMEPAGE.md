# Finraja Homepage Demo

This project is a homepage-only presentation build extracted from the supplied Finraja website project. It retains the original homepage components, styling, animations, branding, header/footer and the existing content API. Other page routes and the admin interface are not exposed; navigation paths return to the homepage.

## Requirements
- Node.js 20.19+ or 22.12+ (the source project uses Vite 8)
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed in the terminal (normally http://localhost:3000).

## Production build
```bash
npm install
npm run build
npm start
```

The server uses the included seed content in runtime-memory mode by default. To connect the original MySQL CMS data, configure `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_USER`, `MYSQL_PASSWORD`, and `MYSQL_DATABASE` in `.env` using your own database credentials. Never share `.env` publicly.

## Deploy for client review
Upload this folder to a Node.js hosting service that supports Node 20.19+ / 22.12+, set the start command to `npm start`, and expose the port configured by the host (the server reads `PORT`). After deployment, share the generated HTTPS URL with the client. A public URL cannot be created from this ZIP alone; hosting access and deployment are required.
