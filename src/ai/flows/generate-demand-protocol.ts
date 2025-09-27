'use server';

/**
 * @fileOverview Flow to generate a unique protocol number for a new demand.
 *
 * - generateDemandProtocol - A function that generates a unique protocol number.
 * - GenerateDemandProtocolInput - The input type for the generateDemandProtocol function.
 * - GenerateDemandProtocolOutput - The return type for the generateDemandProtocol function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDemandProtocolInputSchema = z.object({
  demandId: z.string().describe('The ID of the demand.'),
  existingProtocols: z
    .array(z.string())
    .describe('A list of existing protocol numbers.'),
});
export type GenerateDemandProtocolInput = z.infer<
  typeof GenerateDemandProtocolInputSchema
>;

const GenerateDemandProtocolOutputSchema = z.object({
  protocolNumber: z
    .string()
    .describe('The generated unique protocol number for the demand.'),
});
export type GenerateDemandProtocolOutput = z.infer<
  typeof GenerateDemandProtocolOutputSchema
>;

export async function generateDemandProtocol(
  input: GenerateDemandProtocolInput
): Promise<GenerateDemandProtocolOutput> {
  return generateDemandProtocolFlow(input);
}

const generateDemandProtocolPrompt = ai.definePrompt({
  name: 'generateDemandProtocolPrompt',
  input: {schema: GenerateDemandProtocolInputSchema},
  output: {schema: GenerateDemandProtocolOutputSchema},
  prompt: `You are an assistant that generates unique protocol numbers for demands.

Given a list of existing protocol numbers, generate a new protocol number that is unique and sequential.

Existing Protocol Numbers: {{existingProtocols}}

Demand ID: {{demandId}}

Ensure the generated protocol number is a string.
`,
});

const generateDemandProtocolFlow = ai.defineFlow(
  {
    name: 'generateDemandProtocolFlow',
    inputSchema: GenerateDemandProtocolInputSchema,
    outputSchema: GenerateDemandProtocolOutputSchema,
  },
  async input => {
    const {output} = await generateDemandProtocolPrompt(input);
    return output!;
  }
);
