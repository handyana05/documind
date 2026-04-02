import dotenv from "dotenv";

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 3000),
  azureStorageConnectionString: process.env.AZURE_STORAGE_CONNECTION_STRING ?? "",
  azureStorageContainer: process.env.AZURE_STORAGE_CONTAINER ?? "documents",
  cosmosEndpoint: process.env.COSMOS_ENDPOINT ?? "",
  cosmosKey: process.env.COSMOS_KEY ?? "",
  cosmosDatabase: process.env.COSMOS_DATABASE ?? "documind",
  cosmosContainer: process.env.COSMOS_CONTAINER ?? "documents",
  queueConnectionString: process.env.QUEUE_CONNECTION_STRING ?? "",
  queueName: process.env.QUEUE_NAME ?? "document-processing",
  azureOpenAiEndpoint: process.env.AZURE_OPENAI_ENDPOINT ?? "",
  azureOpenAiApiKey: process.env.AZURE_OPENAI_API_KEY ?? "",
  azureOpenAiDeployment: process.env.AZURE_OPENAI_DEPLOYMENT ?? "gpt-4o-mini",
  jwtSecret: process.env.JWT_SECRET ?? "change-me"
};
