import { logger } from "./utils/logger";
import { processDocumentJob } from "./jobs/processDocumentJob";

export async function startWorker(): Promise<void> {
  logger.info("Worker started");

  setInterval(async () => {
    await processDocumentJob("demo-document-id");
  }, 15000);
}
