# TechPath Project Documentation

TechPath is a career exploration app for Filipino IT students and early-career learners. It combines a Philippine IT career catalog, learning resources, and an AI-assisted assessment that suggests roles and skills to explore.

[Live TechPath site](https://green-rock-0f37e8600.4.azurestaticapps.net) | [Spring Boot backend repository](https://github.com/jfrancis-dev/TechPathBackend)

## User journey

1. Browse career guides, indicative salary ranges, market trends, and learning resources.
2. Create an account or sign in to start the assessment. The assessment asks users to confirm they are 18 or older before answering 37 questions.
3. Review three role recommendations, their estimated fit scores, the reasoning behind them, and skills to try.
4. Download the report as a PDF or reopen the latest saved report from History.

## Architecture

| Component | Implementation | Responsibility |
| --- | --- | --- |
| Frontend | React, TypeScript, Vite, and Tailwind CSS | Career and resource pages, questionnaire, report display, and browser-side PDF generation |
| Backend | Java 17, Spring Boot 4.1, Spring Security, and JPA | Account management, assessment validation, provider calls, and access to saved reports |
| Database | Supabase PostgreSQL | User accounts and assessment reports stored as JSONB |
| AI provider | Groq using `openai/gpt-oss-20b` | Structured career recommendations based on questionnaire selections |
| Hosting and releases | Azure Static Web Apps, Azure Container Apps Consumption, GitHub Actions, GHCR, and Bicep | Static frontend hosting, container hosting, repeatable infrastructure, and manual releases |

```mermaid
flowchart LR
    Browser["Browser"] -->|"Loads React app"| Web["Azure Static Web Apps"]
    Browser -->|"HTTPS and bearer token"| API["Spring Boot API on Azure Container Apps"]
    API -->|"Validated answers and career catalog"| Groq["Groq"]
    API -->|"JDBC over verified TLS"| PostgreSQL["Supabase PostgreSQL"]
    BackendCI["Backend GitHub Actions"] --> GHCR["GitHub Container Registry"]
    GHCR -->|"Commit-tagged image"| API
    FrontendCI["Frontend GitHub Actions"] -->|"Prebuilt dist files"| Web
```

## How the assessment works

The browser submits the year level, age confirmation, and selected option IDs. Spring Boot gets the user ID from the signed JWT and maps each option ID to the server's canonical question and answer text. The Groq prompt contains those selections, the year level, and catalog entries. Provider requests omit names, email addresses, and account IDs.

Groq generates a JSON report with a summary, a strength, a potential roadblock, and three career recommendations. Spring Boot verifies that the roles are distinct and in the catalog and that the estimated fit scores are between 0 and 100. It adds salary and difficulty values from the catalog, sorts by fit, and saves the accepted report under the authenticated account.

The provider call has a 25-second timeout. Each API instance handles up to two assessments concurrently and applies a two-minute cooldown per account. The questionnaire keeps its selections in the browser so the user can retry after a generation failure.

## Backend endpoints

| Endpoint | Access | Purpose |
| --- | --- | --- |
| `POST /api/auth/register` | Public | Create an account and receive a JWT |
| `POST /api/auth/login` | Public | Sign in and receive a JWT |
| `POST /api/assessments` | Signed in | Generate and save a report, then return its session ID |
| `GET /api/assessments/{id}` | Report owner | Retrieve the analysis for a saved report |
| `GET /api/assessments/latest` | Signed in | Retrieve the latest report for that account |
| `GET /actuator/health/liveness` | Public | Check whether the API process is alive |
| `GET /actuator/health/readiness` | Public | Check whether the API can handle requests and reach PostgreSQL |

Passwords are hashed with BCrypt. Spring Boot checks report ownership on every read. Production CORS allows the configured frontend origin. The JWT signing key, database password, and Groq key stay in the backend environment. Vite builds with the public API origin in `VITE_BACKEND_URL`.

## Run and review locally

The frontend uses Node.js 24. Run `npm ci`, `npm run lint`, and `npm run dev` from this repository. The development server uses port 3000 and expects the API on `http://localhost:8080` by default.

The backend uses Java 17 and the Maven Wrapper. Before running `.\mvnw.cmd spring-boot:run`, apply the versioned SQL migration to a disposable PostgreSQL database and set the backend environment variables. The backend runbook lists each variable and the PostgreSQL setup. With a disposable database configured, `.\mvnw.cmd verify` runs the report contract and API integration tests.

[Backend deployment and local setup](https://github.com/jfrancis-dev/TechPathBackend/blob/main/docs/deployment/DEPLOYMENT.md)

## Deployment

The backend workflow tests the app and publishes a non-root Docker image to GHCR tagged with the Git commit SHA. Azure Container Apps runs the image with 0.5 vCPU, 1 GiB of memory, and zero to one replica. A first API request after inactivity can wait for the container to start. The frontend workflow builds `dist` and publishes it to Azure Static Web Apps. The frontend remains available while the API scales to zero.

[Current API readiness endpoint](https://ca-techpath-api.proudplant-cc723185.southeastasia.azurecontainerapps.io/actuator/health/readiness) | [Backend architecture and cost notes](https://github.com/jfrancis-dev/TechPathBackend/tree/main/docs/deployment)

## What to review

- Complete a synthetic assessment and check that the report's reasoning reflects the answers. Compare the recommended roles with the relevant career guides.
- Open History and download the PDF. The web and PDF views should show the same saved report.
- Treat the fit percentages as model-generated estimates. The career catalog and market figures are bundled reference data and need periodic source review.
