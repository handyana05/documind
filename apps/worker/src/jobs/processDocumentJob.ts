import { logger } from "../utils/logger";

export async function processDocumentJob(documentId: string): Promise<void> {
  logger.info(`Pretending to process document ${documentId}`);
}
