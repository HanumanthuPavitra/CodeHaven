'use server';
/**
 * @fileOverview Problem Validation Engine.
 * This flow validates user code against specific test cases.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const TestCaseSchema = z.object({
  input: z.string(),
  expectedOutput: z.string(),
});

const ProblemValidationInputSchema = z.object({
  language: z.enum(['Python', 'C', 'Java']),
  code: z.string(),
  testCases: z.array(TestCaseSchema),
});

const ProblemValidationOutputSchema = z.object({
  passed: z.boolean().describe('True if all test cases passed.'),
  results: z.array(z.object({
    input: z.string(),
    expected: z.string(),
    actual: z.string(),
    passed: z.boolean(),
  })),
  feedback: z.string().describe('A brief explanation of why it passed or failed.'),
});

export type ProblemValidationInput = z.infer<typeof ProblemValidationInputSchema>;
export type ProblemValidationOutput = z.infer<typeof ProblemValidationOutputSchema>;

export async function validateProblem(input: ProblemValidationInput): Promise<ProblemValidationOutput> {
  return problemValidationFlow(input);
}

const problemValidationPrompt = ai.definePrompt({
  name: 'problemValidationPrompt',
  input: { schema: ProblemValidationInputSchema },
  output: { schema: ProblemValidationOutputSchema },
  prompt: `You are a code validator. Check the provided code against multiple test cases.

Language: {{{language}}}
Code:
\`\`\`
{{{code}}}
\`\`\`

Test Cases:
{{#each testCases}}
- Input: "{{input}}", Expected: "{{expectedOutput}}"
{{/each}}

Analyze the code. For each test case, determine the actual output. 
Set 'passed' to true only if EVERY test case matches.
Provide feedback to the student without giving away the solution.`,
});

const problemValidationFlow = ai.defineFlow(
  {
    name: 'problemValidationFlow',
    inputSchema: ProblemValidationInputSchema,
    outputSchema: ProblemValidationOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await problemValidationPrompt(input);
      if (!output) {
        const err = new Error('Problem validation prompt returned empty output.');
        console.error(err);
        throw err;
      }
      return output;
    } catch (error) {
      console.error('problemValidationFlow failed:', error);
      throw error;
    }
  }
);
