import { Request, Response, NextFunction } from "express";
import { v4 as uuidv4 } from "uuid";
import { blobService } from "../services/blobService";
import { cosmosService } from "../services/cosmosService";
import { queueService } from "../services/queueService";
import { DocumentRecord } from "../models/document";

export async function uploadDocument(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "file is required" });
    }

    const { blobPath } = await blobService.uploadFile(req.file.buffer, req.file.originalname);

    const record: DocumentRecord = {
      id: uuidv4(),
      fileName: req.file.originalname,
      contentType: req.file.mimetype,
      blobPath,
      uploadedBy: "demo-user@example.com",
      uploadedAt: new Date().toISOString(),
      status: "uploaded"
    };

    const created = await cosmosService.createDocument(record);
    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
}

export async function listDocuments(_req: Request, res: Response, next: NextFunction) {
  try {
    const documents = await cosmosService.listDocuments();
    res.json(documents);
  } catch (error) {
    next(error);
  }
}

export async function getDocument(req: Request, res: Response, next: NextFunction) {
  try {
    const document = await cosmosService.getDocument(req.params.id);
    if (!document) {
      return res.status(404).json({ message: "document not found" });
    }
    res.json(document);
  } catch (error) {
    next(error);
  }
}

export async function deleteDocument(req: Request, res: Response, next: NextFunction) {
  try {
    const document = await cosmosService.getDocument(req.params.id);
    if (!document) {
      return res.status(404).json({ message: "document not found" });
    }

    await blobService.deleteFile(document.blobPath);
    await cosmosService.deleteDocument(document.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}

export async function processDocument(req: Request, res: Response, next: NextFunction) {
  try {
    const document = await cosmosService.getDocument(req.params.id);
    if (!document) {
      return res.status(404).json({ message: "document not found" });
    }

    await cosmosService.updateDocumentStatus(document.id, "processing");
    await queueService.sendProcessMessage(document.id);

    res.json({ message: "document queued", documentId: document.id });
  } catch (error) {
    next(error);
  }
}
