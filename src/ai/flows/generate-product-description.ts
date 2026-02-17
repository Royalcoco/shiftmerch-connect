'use server';
/**
 * @fileOverview A Genkit flow for generating engaging and SEO-friendly product descriptions.
 *
 * - generateProductDescription - A function that handles the product description generation process.
 * - GenerateProductDescriptionInput - The input type for the generateProductDescription function.
 * - GenerateProductDescriptionOutput - The return type for the generateProductDescription function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  category: z.string().optional().describe('The category the product belongs to.'),
  features: z.array(z.string()).describe('A list of key features or selling points of the product.').default([]),
  targetAudience: z.string().optional().describe('The intended target audience for the product.'),
  keywords: z.array(z.string()).describe('A list of SEO keywords to include in the description.').default([]),
  brandName: z.string().optional().describe('The brand name of the product.'),
  existingDescription: z.string().optional().describe('An existing description to enrich or rewrite.'),
});
export type GenerateProductDescriptionInput = z.infer<typeof GenerateProductDescriptionInputSchema>;

const GenerateProductDescriptionOutputSchema = z.object({
  description: z.string().describe('The generated engaging and SEO-friendly product description.'),
});
export type GenerateProductDescriptionOutput = z.infer<typeof GenerateProductDescriptionOutputSchema>;

export async function generateProductDescription(input: GenerateProductDescriptionInput): Promise<GenerateProductDescriptionOutput> {
  return generateProductDescriptionFlow(input);
}

const generateProductDescriptionPrompt = ai.definePrompt({
  name: 'generateProductDescriptionPrompt',
  input: { schema: GenerateProductDescriptionInputSchema },
  output: { schema: GenerateProductDescriptionOutputSchema },
  prompt: `You are an expert copywriter specializing in creating engaging and SEO-friendly product descriptions.

Generate a detailed product description based on the following information.

Product Name: {{{productName}}}
{{#if brandName}}Brand: {{{brandName}}}{{/if}}
{{#if category}}Category: {{{category}}}{{/if}}

Key Features:
{{#each features}}- {{{this}}}
{{/each}}

{{#if targetAudience}}Target Audience: {{{targetAudience}}}{{/if}}
{{#if keywords}}SEO Keywords: {{#each keywords}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}{{/if}}

{{#if existingDescription}}Existing Description (for enrichment/rewriting): {{{existingDescription}}}{{/if}}

Instructions:
- Create an engaging, persuasive, and SEO-friendly product description.
- Highlight the key features and benefits for the target audience.
- Naturally incorporate the provided SEO keywords.
- Ensure the tone is appropriate for the product and target audience.
- The description should be comprehensive but also easy to read.
- If an existing description is provided, use it as a basis to create a better, more detailed, and SEO-optimized version.
`,
});

const generateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProductDescriptionFlow',
    inputSchema: GenerateProductDescriptionInputSchema,
    outputSchema: GenerateProductDescriptionOutputSchema,
  },
  async (input) => {
    const { output } = await generateProductDescriptionPrompt(input);
    return output!;
  }
);
