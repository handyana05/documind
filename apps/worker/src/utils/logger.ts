export const logger = {
  info: (...args: unknown[]) => console.log("[WORKER][INFO]", ...args),
  error: (...args: unknown[]) => console.error("[WORKER][ERROR]", ...args)
};
