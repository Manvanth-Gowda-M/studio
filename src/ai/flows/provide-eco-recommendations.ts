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

  Based on the product category, provide creative reuse tips and information about recycling centers.

  Product Category: {{{productCategory}}}

  Respond with JSON in the following format:
  {
    "reuseTips": ["Tip 1", "Tip 2", ...],
    "recyclingCenterInfo": "Information about recycling centers"
  }`,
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
