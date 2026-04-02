export const aiService = {
  async summarizeText(text: string): Promise<string> {
    return `Summary placeholder: ${text.slice(0, 120)}`;
  },

  async askQuestion(context: string, question: string): Promise<string> {
    return `Answer placeholder for question: "${question}" using context length ${context.length}.`;
  }
};
