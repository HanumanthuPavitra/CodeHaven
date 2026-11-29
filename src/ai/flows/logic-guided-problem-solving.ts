'use server';
/**
 * @fileOverview A Genkit flow for the 'Logic First Builder' feature.
 * This flow evaluates a user's natural language problem-solving logic against a given problem statement.
 *
 * - logicGuidedProblemSolving - A function that handles the logic evaluation process.
 * - LogicGuidedProblemSolvingInput - The input type for the logicGuidedProblemSolving function.
 * - LogicGuidedProblemSolvingOutput - The return type for the logicGuidedProblemSolving function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const LogicGuidedProblemSolvingInputSchema = z.object({
  problemStatement: z.string().describe('The programming problem statement that the user is trying to solve.'),
  userLogic: z.string().describe('The user-provided natural language logic or algorithm steps.'),
});
export type LogicGuidedProblemSolvingInput = z.infer<typeof LogicGuidedProblemSolvingInputSchema>;

const LogicGuidedProblemSolvingOutputSchema = z.object({
  isCorrect: z.boolean().describe('True if the user\'s logic correctly solves the problem, false otherwise.'),
  feedback: z.string().describe('Detailed feedback on the user\'s logic, explaining why it is correct or what improvements can be made. This feedback should be beginner-friendly.'),
});
export type LogicGuidedProblemSolvingOutput = z.infer<typeof LogicGuidedProblemSolvingOutputSchema>;

export async function logicGuidedProblemSolving(
  input: LogicGuidedProblemSolvingInput
): Promise<LogicGuidedProblemSolvingOutput> {
  return logicGuidedProblemSolvingFlow(input);
}

const logicGuidedProblemSolvingPrompt = ai.definePrompt({
  name: 'logicGuidedProblemSolvingPrompt',
  input: { schema: LogicGuidedProblemSolvingInputSchema },
  output: { schema: LogicGuidedProblemSolvingOutputSchema },
  prompt: `You are an intelligent coding tutor designed to help beginner programmers understand algorithms.
Your goal is to evaluate a student's natural language logic against a given programming problem.
Provide clear, beginner-friendly feedback, and if the logic is incorrect, guide the user towards a better understanding without giving away the direct solution.
Never automatically fix the user's logic or provide code.

Problem Statement: {{{problemStatement}}}

Student's Logic: {{{userLogic}}}

Based on the problem statement, evaluate the student's logic for correctness, clarity, and completeness.
Determine if the logic would lead to a correct solution for the problem.

Provide your evaluation in the following JSON format, focusing on guiding the beginner programmer:
`,
});

const logicGuidedProblemSolvingFlow = ai.defineFlow(
  {
    name: 'logicGuidedProblemSolvingFlow',
    inputSchema: LogicGuidedProblemSolvingInputSchema,
    outputSchema: LogicGuidedProblemSolvingOutputSchema,
  },
  async (input) => {
    try {
      const { output } = await logicGuidedProblemSolvingPrompt(input);
      if (!output) {
        const err = new Error('Logic-guided problem solving prompt returned empty output.');
        console.error(err);
        throw err;
      }
      return output;
    } catch (error) {
      console.error('logicGuidedProblemSolvingFlow failed:', error);
      throw error;
    }
  }
);
