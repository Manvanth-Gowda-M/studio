'use server';
/**
 * @fileOverview Provides eco-friendly recommendations for a scanned product.
 *
 * - provideEcoRecommendations - A function that provides eco recommendations.
 * - ProvideEcoRecommendationsInput - The input type for the provideEcoRecommendations function.
 * - ProvideEcoRecommendationsOutput - The return type for the provideEcoRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProvideEcoRecommendationsInputSchema = z.object({
  productCategory: z
    .string()
    .describe('The category of the scanned product (e.g., plastic, metal, glass).'),
});
export type ProvideEcoRecommendationsInput = z.infer<typeof ProvideEcoRecommendationsInputSchema>;

const ProvideEcoRecommendationsOutputSchema = z.object({
  reuseTips: z.array(z.string()).describe('Creative reuse tips for the product.'),
  recyclingCenterInfo: z
    .string()
    .describe('Information about nearby recycling centers (optional).'),
  recyclingSectors: z.object({
    household: z.string().describe("How to recycle the item in a household setting."),
    industrial: z.string().describe("How the item is recycled in an industrial setting."),
    other: z.string().describe("Other relevant recycling information or sectors."),
  }).describe("Information on how the product is recycled across different sectors.")
});
export type ProvideEcoRecommendationsOutput = z.infer<typeof ProvideEcoRecommendationsOutputSchema>;

export async function provideEcoRecommendations(input: ProvideEcoRecommendationsInput): Promise<ProvideEcoRecommendationsOutput> {
  return provideEcoRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'provideEcoRecommendationsPrompt',
  input: {schema: ProvideEcoRecommendationsInputSchema},
  output: {schema: ProvideEcoRecommendationsOutputSchema},
  prompt: `You are an AI assistant designed to provide eco-friendly recommendations for scanned products.

  Based on the product category, provide creative reuse tips, information about recycling centers, and details on how the product is recycled in different sectors.

  Product Category: {{{productCategory}}}

  Provide details for household, industrial, and any other relevant recycling sectors. If information for a sector is not applicable, state that.`,
});

const provideEcoRecommendationsFlow = ai.defineFlow(
  {
    name: 'provideEcoRecommendationsFlow',
    inputSchema: ProvideEcoRecommendationsInputSchema,
    outputSchema: ProvideEcoRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
