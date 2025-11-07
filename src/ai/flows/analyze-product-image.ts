'use server';

/**
 * @fileOverview Analyzes a product image to predict its life stage, reusability, and recyclability.
 *
 * - analyzeProductImage - A function that handles the product image analysis process.
 * - AnalyzeProductImageInput - The input type for the analyzeProductImage function.
 * - AnalyzeProductImageOutput - The return type for the analyzeProductImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeProductImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a product, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type AnalyzeProductImageInput = z.infer<typeof AnalyzeProductImageInputSchema>;

const AnalyzeProductImageOutputSchema = z.object({
  object: z.string().describe('The identified product name.'),
  condition: z.string().describe('The condition of the product (e.g., new, used, damaged).'),
  life_remaining: z.string().describe('The estimated remaining life of the product as a percentage (e.g., 60%).'),
  recyclable: z.boolean().describe('Whether the product is recyclable.'),
  eco_score: z.number().describe('A score indicating the environmental friendliness of the product and its disposal.'),
  co2_saved: z.string().describe('The estimated CO2 saved by recycling the product (e.g., 0.18 kg).'),
});
export type AnalyzeProductImageOutput = z.infer<typeof AnalyzeProductImageOutputSchema>;

export async function analyzeProductImage(input: AnalyzeProductImageInput): Promise<AnalyzeProductImageOutput> {
  return analyzeProductImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeProductImagePrompt',
  input: {schema: AnalyzeProductImageInputSchema},
  output: {schema: AnalyzeProductImageOutputSchema},
  prompt: `You are an AI assistant specializing in analyzing product images to determine their recyclability and environmental impact.\n\nYou will receive an image of a product and should analyze it to determine its condition, remaining life, recyclability, and potential CO2 savings.\n\nAnalyze the following product image and provide the requested information in the output schema.\n\nImage: {{media url=photoDataUri}}\n\nEnsure that the 'condition' field accurately reflects the state of the product, considering factors like scratches, dents, and wear.\nBased on the condition of the product, derive a suitable life_remaining percentage.
\nFollow the schema, and return valid JSON.`,
});

const analyzeProductImageFlow = ai.defineFlow(
  {
    name: 'analyzeProductImageFlow',
    inputSchema: AnalyzeProductImageInputSchema,
    outputSchema: AnalyzeProductImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
