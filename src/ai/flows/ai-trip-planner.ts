'use server';

/**
 * @fileOverview AI Trip Planner flow. It takes a starting point, destination, and vehicle model as input and suggests the optimal route with charging stops, estimated cost, and best charging times.
 *
 * - aiTripPlanner - A function that handles the AI trip planning process.
 * - AiTripPlannerInput - The input type for the aiTripPlanner function.
 * - AiTripPlannerOutput - The return type for the aiTripPlanner function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiTripPlannerInputSchema = z.object({
  start: z.string().describe('The starting point of the trip.'),
  destination: z.string().describe('The destination of the trip.'),
  vehicleModel: z.string().describe('The model of the electric vehicle.'),
});
export type AiTripPlannerInput = z.infer<typeof AiTripPlannerInputSchema>;

const AiTripPlannerOutputSchema = z.object({
  routeMap: z.string().describe('A description of the route map with charging stops.'),
  estimatedCost: z.number().describe('The estimated cost of the trip in dollars.'),
  bestChargingTimes: z.string().describe('The best times to charge the vehicle during the trip.'),
});
export type AiTripPlannerOutput = z.infer<typeof AiTripPlannerOutputSchema>;

export async function aiTripPlanner(input: AiTripPlannerInput): Promise<AiTripPlannerOutput> {
  return aiTripPlannerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiTripPlannerPrompt',
  input: {schema: AiTripPlannerInputSchema},
  output: {schema: AiTripPlannerOutputSchema},
  prompt: `You are an AI trip planner for electric vehicles. Given the starting point, destination, and vehicle model, you will suggest the optimal route with charging stops, estimated cost, and best charging times.

Starting Point: {{{start}}}
Destination: {{{destination}}}
Vehicle Model: {{{vehicleModel}}}

Consider the following:
- Availability of charging stations along the route
- Charging time at each station
- Cost of charging at each station
- Optimal speed for energy efficiency

Respond in a JSON format with the following keys: routeMap, estimatedCost, bestChargingTimes. The estimatedCost should be a number without units.
`,
});

const aiTripPlannerFlow = ai.defineFlow(
  {
    name: 'aiTripPlannerFlow',
    inputSchema: AiTripPlannerInputSchema,
    outputSchema: AiTripPlannerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
