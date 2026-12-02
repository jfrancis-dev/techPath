# TechPath

TechPath is a Philippine IT career assessment and resource guide built with React, TypeScript, and Vite.

With Node.js 24, run `npm ci`, `npm run lint`, and `npm run dev`. For local API development, start the Spring Boot backend on `http://localhost:8080`. Configure another origin through `VITE_BACKEND_URL`.

For production, set `VITE_BACKEND_URL` to the API's HTTPS origin and run `npm run build`. The GitHub workflow uploads the prebuilt `dist` folder to Azure Static Web Apps through a manual release. See the deployment runbook in the backend repository for settings and verification.
