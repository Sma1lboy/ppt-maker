#!/usr/bin/env bun

import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { Command } from "commander";
import { config, validateEnv } from "../config/env.js";
import { generatePresentation } from "../generators/content.js";
import { generateHTML } from "../generators/html.js";

const program = new Command();

program
	.name("ppt-maker")
	.description("AI-powered HTML presentation generator")
	.version("0.1.0");

program
	.argument("<query>", "Topic or query for the presentation")
	.option("-o, --output <path>", "Output file path", "presentation.html")
	.option("-t, --theme <theme>", "Theme: dark, light, or blue", "dark")
	.option("-m, --model <model>", "AI model to use", config.defaultModel)
	.action(async (query: string, options) => {
		try {
			validateEnv();

			const theme = options.theme as "dark" | "light" | "blue";
			if (!["dark", "light", "blue"].includes(theme)) {
				console.error("Error: Theme must be one of: dark, light, blue");
				process.exit(1);
			}

			console.log("🚀 Starting PPT generation...\n");

			const presentation = await generatePresentation(query, options.model);

			console.log("📝 Generating HTML...");
			const html = generateHTML(presentation, theme);

			const outputPath = join(process.cwd(), options.output);
			await writeFile(outputPath, html, "utf-8");

			console.log(`\n✅ Presentation created successfully!`);
			console.log(`📄 File: ${outputPath}`);
			console.log(`📊 Slides: ${presentation.slides.length}`);
			console.log(`🎨 Theme: ${theme}`);
			console.log(
				`\n💡 Open the file in your browser to view the presentation`,
			);
			console.log(`   Use arrow keys or click buttons to navigate`);
		} catch (error) {
			if (error instanceof Error) {
				console.error(`\n❌ Error: ${error.message}`);
			} else {
				console.error(`\n❌ Unknown error occurred`);
			}
			process.exit(1);
		}
	});

program.parse();
