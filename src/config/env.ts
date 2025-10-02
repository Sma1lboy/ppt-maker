import dotenv from "dotenv";

dotenv.config();

export const config = {
	openRouterApiKey: process.env.OPENROUTER_API_KEY || "",
	defaultModel: "google/gemini-2.5-flash-image-preview",
};

export function validateEnv(): void {
	if (!config.openRouterApiKey) {
		console.error("Error: OPENROUTER_API_KEY is not set in .env file");
		console.log("Please create a .env file with your OpenRouter API key:");
		console.log("OPENROUTER_API_KEY=your_api_key_here");
		process.exit(1);
	}
}
