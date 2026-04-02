# DocuMind Starter

DocuMind is a starter project for learning and practicing:
- AZ-204 (Azure Developer Associate)
- CKAD (Certified Kubernetes Application Developer)
- AI-200 (Azure AI Engineer Associate)

## What this starter includes
- Node.js + TypeScript API
- Node.js + TypeScript worker
- Azure-friendly service abstractions
- Dockerfiles for API and worker
- Kubernetes manifests
- A practical roadmap for evolving the project

## Architecture
```mermaid
flowchart TD
    U[User / Frontend / Postman] --> API[DocuMind API]

    API --> Blob[Azure Blob Storage]
    API --> Cosmos[Azure Cosmos DB]
    API --> Queue[Azure Queue or Service Bus]
    API --> KV[Azure Key Vault]
    API --> AI[Azure OpenAI]
    API --> AppI[Application Insights]

    Queue --> Worker[DocuMind Worker]
    Worker --> Blob
    Worker --> Cosmos
    Worker --> AI
    Worker --> AppI

    subgraph Kubernetes / Container Runtime
      API
      Worker
    end
```

This project starts as a local API + worker setup, then evolves into an Azure-hosted and Kubernetes-deployed application.

## Suggested feature roadmap
1. Health endpoint
2. Upload document to Blob Storage
3. Save metadata to Cosmos DB
4. Queue processing job
5. Worker processes document
6. Summarize with Azure OpenAI
7. Ask questions about a document
8. Deploy to Kubernetes

## Local development
### Prerequisites
- Node.js 20+
- npm 10+

### Run the API
```bash
cd apps/api
npm install
npm run dev
```

### Run the worker
```bash
cd apps/worker
npm install
npm run dev
```

## Environment variables
Copy `.env.example` into:
- `apps/api/.env`
- `apps/worker/.env`

Then fill in the Azure values.

## First milestone
Get these working first:
- `GET /health`
- `POST /documents`
- `GET /documents`
- `GET /documents/:id`

After that, wire Blob Storage and Cosmos DB.
