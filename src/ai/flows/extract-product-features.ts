'use server';
/**
 * @fileOverview This file contains a Genkit flow for extracting key features from product descriptions.
 *
 * - extractProductFeatures - A function that extracts key features from a given product description.
 * - ExtractProductFeaturesInput - The input type for the extractProductFeatures function.
 * - ExtractProductFeaturesOutput - The return type for the extractProductFeatures function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractProductFeaturesInputSchema = z.object({
  productDescription: z.string().describe('The raw product description or data from which to extract features.'),
});
export type ExtractProductFeaturesInput = z.infer<typeof ExtractProductFeaturesInputSchema>;

const ExtractProductFeaturesOutputSchema = z.object({
  features: z.array(z.string()).describe('A concise list of key features extracted from the product description.'),
});
export type ExtractProductFeaturesOutput = z.infer<typeof ExtractProductFeaturesOutputSchema>;

export async function extractProductFeatures(
  input: ExtractProductFeaturesInput
): Promise<ExtractProductFeaturesOutput> {
  return extractProductFeaturesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractProductFeaturesPrompt',
  input: {schema: ExtractProductFeaturesInputSchema},
  output: {schema: ExtractProductFeaturesOutputSchema},
  prompt: `You are an expert product merchandiser. Your task is to extract a concise list of key features from the provided product description. List each feature as a separate item. Do not include any introductory or concluding sentences, only the list of features.

Product Description: {{{productDescription}}}`,
});

const extractProductFeaturesFlow = ai.defineFlow(
  {
    name: 'extractProductFeaturesFlow',
    inputSchema: ExtractProductFeaturesInputSchema,
    outputSchema: ExtractProductFeaturesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
