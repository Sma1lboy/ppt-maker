import OpenAI from "openai";
import { config } from "../config/env";
import { createSystemPrompt } from "../prompts/system";

const client = new OpenAI({
	baseURL: "https://openrouter.ai/api/v1",
	apiKey: config.openRouterApiKey,
});

export async function generateSlides(
	query: string,
	model: string = config.defaultModel,
): Promise<string[]> {
	console.log(`Generating slides for: "${query}"`);
	console.log(`Using model: ${model}`);

	const supportsJsonMode = model.includes("anthropic") || model.includes("gpt");
	const supportsImageGen = model.includes("gemini") && model.includes("image");

	try {
		const completion = await client.chat.completions.create({
			model,
			messages: [
				{ role: "system", content: createSystemPrompt(supportsImageGen) },
				{
					role: "user",
					content: `Create a complete presentation about: ${query}`,
				},
			],
			temperature: 0.7,
			...(supportsJsonMode && { response_format: { type: "json_object" } }),
		});

		const content = completion.choices[0]?.message?.content;
		if (!content) {
			throw new Error("No content generated from AI");
		}

		let cleanContent = content.trim();
		if (cleanContent.startsWith("```json")) {
			cleanContent = cleanContent
				.replace(/^```json\n?/, "")
				.replace(/\n?```$/, "");
		} else if (cleanContent.startsWith("```")) {
			cleanContent = cleanContent.replace(/^```\n?/, "").replace(/\n?```$/, "");
		}

		const result = JSON.parse(cleanContent) as { slides: string[] };

		if (!result.slides || result.slides.length === 0) {
			throw new Error("Invalid slides structure from AI");
		}

		console.log(`✓ Generated ${result.slides.length} slides`);
		return result.slides;
	} catch (error) {
		if (error instanceof Error) {
			throw new Error(`Failed to generate slides: ${error.message}`);
		}
		throw error;
	}
}
