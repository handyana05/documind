import { Request, Response, NextFunction } from "express";
import { cosmosService } from "../services/cosmosService";
import { aiService } from "../services/aiService";

export async function summarizeDocument(req: Request, res: Response, next: NextFunction) {
  try {
    const document = await cosmosService.getDocument(req.params.id);
    if (!document) {
      return res.status(404).json({ message: "document not found" });
    }

    const summary = await aiService.summarizeText(`Pretend content for ${document.fileName}`);
    await cosmosService.updateDocumentSummary(document.id, summary);

    res.json({ documentId: document.id, summary });
  } catch (error) {
    next(error);
  }
}

export async function askDocumentQuestion(req: Request, res: Response, next: NextFunction) {
  try {
    const document = await cosmosService.getDocument(req.params.id);
    if (!document) {
      return res.status(404).json({ message: "document not found" });
    }

    const question = String(req.body?.question ?? "").trim();
    if (!question) {
      return res.status(400).json({ message: "question is required" });
    }

    const answer = await aiService.askQuestion(`Pretend content for ${document.fileName}`, question);
    res.json({ documentId: document.id, question, answer });
  } catch (error) {
    next(error);
  }
}
