import { logger } from "../config/logger";

export const queueService = {
  async sendProcessMessage(documentId: string): Promise<void> {
    logger.info(`Queued document ${documentId} for processing`);
  }
};
