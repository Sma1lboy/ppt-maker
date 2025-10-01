import OpenAI from "openai";
import { config } from "../config/env.js";
import type { Presentation } from "../types/index.js";

const client = new OpenAI({
	baseURL: "https://openrouter.ai/api/v1",
	apiKey: config.openRouterApiKey,
});

const SYSTEM_PROMPT = `你是一个专业的 PPT 内容生成助手。根据用户的主题生成结构化的演示文稿内容。

返回格式必须是 JSON，结构如下：
{
  "title": "演示文稿标题",
  "author": "作者名称（可选）",
  "slides": [
    {
      "title": "幻灯片标题",
      "content": ["要点1", "要点2", "要点3"],
      "notes": "演讲者备注（可选）"
    }
  ]
}

要求：
1. 标题页要吸引人
2. 每页内容简洁，3-5个要点
3. 逻辑清晰，层次分明
4. 最后一页为总结或结束页
5. 只返回 JSON，不要额外说明`;

export async function generatePresentation(
	query: string,
	model: string = config.defaultModel,
): Promise<Presentation> {
	console.log(`Generating presentation for: "${query}"`);
	console.log(`Using model: ${model}`);

	try {
		const completion = await client.chat.completions.create({
			model,
			messages: [
				{ role: "system", content: SYSTEM_PROMPT },
				{
					role: "user",
					content: `请为以下主题生成一个完整的演示文稿：${query}`,
				},
			],
			temperature: 0.7,
			response_format: { type: "json_object" },
		});

		const content = completion.choices[0]?.message?.content;
		if (!content) {
			throw new Error("No content generated from AI");
		}

		const presentation = JSON.parse(content) as Presentation;

		if (
			!presentation.title ||
			!presentation.slides ||
			presentation.slides.length === 0
		) {
			throw new Error("Invalid presentation structure from AI");
		}

		console.log(`✓ Generated ${presentation.slides.length} slides`);
		return presentation;
	} catch (error) {
		if (error instanceof Error) {
			throw new Error(`Failed to generate presentation: ${error.message}`);
		}
		throw error;
	}
}
