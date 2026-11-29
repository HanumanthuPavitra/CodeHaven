'use server';
/**
 * @fileOverview Intelligent Code Execution Engine.
 * This flow simulates the execution of Python, C, and Java code to provide 
 * dynamic output, errors, and memory visualization steps.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExecutionStepSchema = z.object({
  code: z.string().describe('The line of code being executed.'),
  line: z.number().describe('The line number (1-based).'),
  variables: z.array(z.object({
    name: z.string(),
    value: z.union([z.string(), z.number(), z.boolean()]),
    address: z.string().describe('Memory address simulation (e.g., 0x100).'),
  })),
});

const CodeExecutionInputSchema = z.object({
  language: z.enum(['Python', 'C', 'Java']),
  code: z.string().describe('The user provided source code.'),
  userInput: z.string().optional().describe('Input provided to the program via stdin.'),
});

const CodeExecutionOutputSchema = z.object({
  output: z.string().describe('The full console output of the program.'),
  error: z.string().nullable().describe('The compiler or runtime error message, if any.'),
  executionSteps: z.array(ExecutionStepSchema).describe('Step-by-step execution path for visualization.'),
});

export type CodeExecutionInput = z.infer<typeof CodeExecutionInputSchema>;
export type CodeExecutionOutput = z.infer<typeof CodeExecutionOutputSchema>;

export async function executeCode(input: CodeExecutionInput): Promise<CodeExecutionOutput> {
  return codeExecutionFlow(input);
}

const codeExecutionPrompt = ai.definePrompt({
  name: 'codeExecutionPrompt',
  input: { schema: CodeExecutionInputSchema },
  output: { schema: CodeExecutionOutputSchema },
  prompt: `You are a high-fidelity code execution engine for Python, C, and Java.
Your task is to precisely determine the output, errors, and state changes of the provided code.

Language: {{{language}}}
Input: {{{userInput}}}

Code:
\`\`\`
{{{code}}}
\`\`\`

Instructions:
1. Identify any syntax or logical errors. If errors exist, set the 'error' field with the standard compiler/interpreter error message and return empty output.
2. If the code is valid, simulate its execution line-by-line.
3. Capture the 'output' exactly as it would appear in a standard console.
4. For 'executionSteps', provide a detailed trace of variable states and memory addresses for visualization. 
5. Ensure the addresses (like 0x7ffd) are consistent for the same variables.

Return the result as JSON.`,
});

const codeExecutionFlow = ai.defineFlow(
  {
    name: 'codeExecutionFlow',
    inputSchema: CodeExecutionInputSchema,
    outputSchema: CodeExecutionOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await codeExecutionPrompt(input);
      if (!output) {
        const err = new Error('Code execution prompt returned empty output.');
        console.error(err);
        throw err;
      }
      return output;
    } catch (error) {
      console.error('codeExecutionFlow failed:', error);
      throw error;
    }
  }
);
