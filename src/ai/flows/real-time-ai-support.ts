'use server';

/**
 * @fileOverview An AI chatbot for real-time support within the EV Portal app.
 *
 * - realTimeAiSupport - A function that provides real-time support, suggests routes, answers EV-related queries, and accesses user data.
 * - RealTimeAiSupportInput - The input type for the realTimeAiSupport function.
 * - RealTimeAiSupportOutput - The return type for the realTimeAiSupport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RealTimeAiSupportInputSchema = z.object({
  query: z.string().describe('The user query for real-time support.'),
  userBookings: z.string().optional().describe('User booking history, if available.'),
  location: z.string().optional().describe('The current location of the user.'),
  tripData: z.string().optional().describe('Current trip data, if available.'),
});
export type RealTimeAiSupportInput = z.infer<typeof RealTimeAiSupportInputSchema>;

const RealTimeAiSupportOutputSchema = z.object({
  response: z.string().describe('The AI chatbot response to the user query.'),
});
export type RealTimeAiSupportOutput = z.infer<typeof RealTimeAiSupportOutputSchema>;

export async function realTimeAiSupport(input: RealTimeAiSupportInput): Promise<RealTimeAiSupportOutput> {
  return realTimeAiSupportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'realTimeAiSupportPrompt',
  input: {schema: RealTimeAiSupportInputSchema},
  output: {schema: RealTimeAiSupportOutputSchema},
  prompt: `You are an AI chatbot providing real-time support for an EV app user.

You have access to the following information about the user:
- Booking History: {{{userBookings}}}
- Location: {{{location}}}
- Trip Data: {{{tripData}}}

Use this information to answer the user's query and provide helpful suggestions.

User Query: {{{query}}}`,
});

const realTimeAiSupportFlow = ai.defineFlow(
  {
    name: 'realTimeAiSupportFlow',
    inputSchema: RealTimeAiSupportInputSchema,
    outputSchema: RealTimeAiSupportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
