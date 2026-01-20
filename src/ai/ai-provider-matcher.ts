// This file implements the Genkit flow for matching tasks with suitable providers based on skills and location.
'use server';

/**
 * @fileOverview An AI-powered service provider matcher.
 *
 * - matchProviders - A function that matches tasks with suitable providers.
 * - MatchProvidersInput - The input type for the matchProviders function.
 * - MatchProvidersOutput - The return type for the matchProviders function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MatchProvidersInputSchema = z.object({
  taskDescription: z.string().describe('The description of the task that needs to be done.'),
  taskLocation: z.string().describe('The general location of the task (e.g., city, neighborhood).'),
  taskBudget: z.number().describe('The budget for the task in USD.'),
  taskDesiredDateTime: z.string().describe('The desired date and time for the task.'),
  providerSkills: z.array(z.string()).describe('A list of skills that the provider should have.'),
});
export type MatchProvidersInput = z.infer<typeof MatchProvidersInputSchema>;

const MatchProvidersOutputSchema = z.array(
  z.object({
    providerId: z.string().describe('The unique identifier of the service provider.'),
    providerName: z.string().describe('The name of the service provider.'),
    providerSkills: z.array(z.string()).describe('The skills of the service provider.'),
    providerHourlyRate: z.number().describe('The hourly rate of the service provider in USD.'),
    providerAvailability: z.string().describe('The availability of the service provider.'),
    matchScore: z.number().describe('A score indicating how well the provider matches the task (0-1).'),
    reasoning: z.string().describe('Explanation of why the provider is a good match for the task'),
  })
).describe('A list of service providers that match the task, sorted by match score.');
export type MatchProvidersOutput = z.infer<typeof MatchProvidersOutputSchema>;


export async function matchProviders(input: MatchProvidersInput): Promise<MatchProvidersOutput> {
  return matchProvidersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'matchProvidersPrompt',
  input: {schema: MatchProvidersInputSchema},
  output: {schema: MatchProvidersOutputSchema},
  prompt: `You are an expert at matching customers with service providers.

  Given a task description, location, budget, desired date/time, and a list of provider skills, your job is to identify the best service providers for the task.
  You must return a sorted list of service providers, along with a match score (0-1) indicating how well they match the task.
  Each service provider object should contain the id, name, skills, hourly rate, availability, matchScore, and a short explanation of why that provider is a good match for the task.

  Here are the details of the task:
  Description: {{{taskDescription}}}
  Location: {{{taskLocation}}}
  Budget: {{{taskBudget}}}
  Desired Date/Time: {{{taskDesiredDateTime}}}

  Skills required for the task: 
  {{#each providerSkills}}
  - {{{this}}}
  {{/each}}

  Return a JSON array of service providers, sorted by match score in descending order.
  `,
});

const matchProvidersFlow = ai.defineFlow(
  {
    name: 'matchProvidersFlow',
    inputSchema: MatchProvidersInputSchema,
    outputSchema: MatchProvidersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
