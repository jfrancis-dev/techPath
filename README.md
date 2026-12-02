# TechPath

A full-stack career exploration app for Filipino IT students and early-career learners. Explore local career guides, complete a 37-question assessment, and get a personalized report with three IT roles to investigate.

[Live demo](https://green-rock-0f37e8600.4.azurestaticapps.net) | [Sample assessment](#sample-assessment) | [Project documentation](PROJECT_DOCUMENTATION.md) | [Backend repository](https://github.com/jfrancis-dev/TechPathBackend)

![TechPath homepage with links to explore careers and start the assessment](docs/images/techpath-home.jpg)

## What you can do

- Browse **nine Philippine IT career paths**, compare indicative Metro Manila and provincial salary ranges, and find learning resources.
- Sign in to complete the assessment and see how your answers relate to three career recommendations, each with an estimated fit score and skills to try.
- Reopen your latest saved report from History or download it as a PDF.

## Sample assessment

The report below shows the live React interface using synthetic sample data.

![Sample TechPath assessment showing report reasoning, a PDF download, and a Junior Data Analyst recommendation](docs/images/techpath-assessment.jpg)

## Engineering highlights

- **Structured LLM integration.** The Spring Boot API sends server-validated questionnaire selections to Groq, checks the JSON shape, exact catalog titles, and score bounds, then adds salary and difficulty data from the catalog.
- **Account-scoped results.** Spring Security verifies the JWT and checks report ownership. Supabase PostgreSQL stores accepted reports as JSONB.
- **Azure deployment.** Static Web Apps serves the React build. Container Apps runs the Dockerized API with scale-to-zero. GitHub Actions publishes commit-tagged images and Bicep defines the Azure resources.

The career and resource pages open directly from the live demo. The assessment requires a sign-in, and the first API request after idle may take longer while the container starts.

[Architecture diagram, API endpoints, and deployment notes](PROJECT_DOCUMENTATION.md)

Explore the [assessment UI](src/pages/Assessment.tsx), [API client](src/services/api.ts), [PDF report](src/components/AssessmentPDF.tsx), and [Azure release workflow](.github/workflows/azure-static-web-apps-salmon-bay-0bc09a310.yml).

## Run the frontend locally

Use Node.js 24 and run:

~~~bash
npm ci
npm run dev
~~~

Open `http://localhost:3000`. The frontend expects the Spring Boot API on `http://localhost:8080` by default. Set `VITE_BACKEND_URL` to use a different API origin. See the backend guide for PostgreSQL, API credentials, and local startup. [Backend setup guide](https://github.com/jfrancis-dev/TechPathBackend/blob/main/docs/deployment/DEPLOYMENT.md)

Run `npm run lint` for code checks. For a production build, set `VITE_BACKEND_URL` to the deployed API's HTTPS origin and run `npm run build`.

## License

[MIT](LICENSE)
