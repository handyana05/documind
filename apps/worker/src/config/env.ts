import dotenv from "dotenv";

dotenv.config();

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  queueName: process.env.QUEUE_NAME ?? "document-processing"
};
