import { DocumentRecord } from "../models/document";

const documents = new Map<string, DocumentRecord>();

export const cosmosService = {
  async createDocument(record: DocumentRecord): Promise<DocumentRecord> {
    documents.set(record.id, record);
    return record;
  },

  async listDocuments(): Promise<DocumentRecord[]> {
    return Array.from(documents.values()).sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
  },

  async getDocument(id: string): Promise<DocumentRecord | null> {
    return documents.get(id) ?? null;
  },

  async deleteDocument(id: string): Promise<boolean> {
    return documents.delete(id);
  },

  async updateDocumentStatus(id: string, status: DocumentRecord["status"]): Promise<DocumentRecord | null> {
    const existing = documents.get(id);
    if (!existing) return null;
    const updated = { ...existing, status };
    documents.set(id, updated);
    return updated;
  },

  async updateDocumentSummary(id: string, summary: string): Promise<DocumentRecord | null> {
    const existing = documents.get(id);
    if (!existing) return null;
    const updated = { ...existing, summary, status: "completed" as const };
    documents.set(id, updated);
    return updated;
  }
};
