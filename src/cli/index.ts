#!/usr/bin/env bun

import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { Command } from "commander";
import { config, validateEnv } from "../config/env";
import { generateSlides } from "../generators/content";
import { generateNavigatorHTML } from "../generators/html";

const program = new Command();

program
	.name("ppt-maker")
	.description("AI-powered HTML presentation generator")
	.version("0.1.0");

program
	.argument("<query>", "Topic or query for the presentation")
	.option("-o, --output <path>", "Output file path", "presentation.html")
	.option("-m, --model <model>", "AI model to use", config.defaultModel)
	.action(async (query: string, options) => {
		try {
			validateEnv();

			console.log("🚀 Starting presentation generation...\n");

			const slides = await generateSlides(query, options.model);

			console.log("📝 Creating navigator HTML...");
			const html = generateNavigatorHTML(slides);

			const outputPath = join(process.cwd(), options.output);
			await writeFile(outputPath, html, "utf-8");

			console.log(`\n✅ Presentation created successfully!`);
			console.log(`📄 File: ${outputPath}`);
			console.log(`📊 Slides: ${slides.length}`);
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
