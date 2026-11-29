'use server';
/**
 * @fileOverview Provides an intelligent error assistance system for programming students.
 *
 * - intelligentErrorAssistance - A function that provides beginner-friendly explanations and deeper guidance for code errors.
 * - IntelligentErrorAssistanceInput - The input type for the intelligentErrorAssistance function.
 * - IntelligentErrorAssistanceOutput - The return type for the intelligentErrorAssistance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentErrorAssistanceInputSchema = z.object({
  language: z
    .enum(['Python', 'C', 'Java'])
    .describe('The programming language of the code.'),
  userCode: z.string().describe('The user\u0027s code that caused the error.'),
  errorMessage: z.string().describe('The raw compiler/interpreter error message.'),
});
export type IntelligentErrorAssistanceInput = z.infer<
  typeof IntelligentErrorAssistanceInputSchema
>;

const IntelligentErrorAssistanceOutputSchema = z.object({
  beginnerExplanation:
    z.string().describe('A beginner-friendly explanation of the error, presented in bullet points.'),
  deeperGuidance:
    z.string().describe('More in-depth guidance for resolving the error, presented in bullet points.'),
});
export type IntelligentErrorAssistanceOutput = z.infer<
  typeof IntelligentErrorAssistanceOutputSchema
>;

export async function intelligentErrorAssistance(
  input: IntelligentErrorAssistanceInput
): Promise<IntelligentErrorAssistanceOutput> {
  return intelligentErrorAssistanceFlow(input);
}

const intelligentErrorAssistancePrompt = ai.definePrompt({
  name: 'intelligentErrorAssistancePrompt',
  input: {schema: IntelligentErrorAssistanceInputSchema},
  output: {schema: IntelligentErrorAssistanceOutputSchema},
  prompt: `You are an intelligent coding tutor designed to help beginner students understand programming errors.
Your goal is to provide clear, beginner-friendly explanations and deeper guidance without directly fixing the code.
Always respond in JSON format, adhering to the following schema:

{{jsonSchema IntelligentErrorAssistanceOutputSchema}}

The student is working with {{language}} code.

Here is the student's code:
'\u0060\u0060\u0060
{{{userCode}}}
'\u0060\u0060\u0060

Here is the error message they received:
'\u0060\u0060\u0060
{{{errorMessage}}}
'\u0060\u0060\u0060

Based on the provided code and error message, provide:
- A beginner-friendly explanation of the error. This should be concise and easy to understand for someone new to programming. Use bullet points.
- Deeper guidance. This should provide more detailed insights, common causes, and strategies for debugging, but still without giving away the exact solution. Use bullet points.

Ensure the explanations are very clear and beginner-friendly. Remember, do NOT fix the code. Only explain and guide.`,
});

const intelligentErrorAssistanceFlow = ai.defineFlow(
  {
    name: 'intelligentErrorAssistanceFlow',
    inputSchema: IntelligentErrorAssistanceInputSchema,
    outputSchema: IntelligentErrorAssistanceOutputSchema,
  },
  async input => {
    try {
      const {output} = await intelligentErrorAssistancePrompt(input);
      if (!output) {
        const err = new Error('Intelligent error assistance prompt returned empty output.');
        console.error(err);
        throw err;
      }
      return output;
    } catch (error) {
      console.error('intelligentErrorAssistanceFlow failed:', error);
      throw error;
    }
  }
);
