export const blobService = {
  async uploadFile(_buffer: Buffer, fileName: string): Promise<{ blobPath: string }> {
    const blobPath = `documents/${Date.now()}-${fileName}`;
    return { blobPath };
  },

  async deleteFile(_blobPath: string): Promise<void> {
    return;
  }
};
