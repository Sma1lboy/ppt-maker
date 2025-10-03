# ppt-maker

AI-powered HTML presentation generator using OpenRouter API. Create beautiful, interactive presentations from a simple text query.

## Features

- 🤖 AI-generated presentation content using various LLM models
- 🎨 Beautiful, modern HTML presentations with CSS styling
- 🖼️ AI-generated images for visual content
- 📱 Responsive design with keyboard navigation
- ⚡ Fast generation using Bun runtime
- 🎯 Simple CLI interface

## Prerequisites

- [Bun](https://bun.sh) v1.2.19 or later
- OpenRouter API key ([Get one here](https://openrouter.ai))

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd ppt-maker
```

2. Install dependencies:
```bash
bun install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Add your OpenRouter API key to [.env](.env):
```
OPENROUTER_API_KEY=your_openrouter_api_key_here
```

## Usage

### Basic Usage

Generate a presentation by providing a topic:

```bash
bun run dev "Introduction to Machine Learning"
```

Or using the start script:

```bash
bun start "History of Web Development"
```

### Advanced Options

**Specify output file:**
```bash
bun run dev "Climate Change" --output my-presentation.html
```

**Use a different AI model:**
```bash
bun run dev "Quantum Computing" --model google/gemini-2.5-flash-image-preview
```

### CLI Options

- `<query>` - Topic or query for the presentation (required)
- `-o, --output <path>` - Output file path (default: `presentation.html`)
- `-m, --model <model>` - AI model to use (default: `google/gemini-2.5-flash-image-preview`)

### Examples

```bash
# Generate presentation about AI ethics
bun start "AI Ethics and Responsible AI"

# Custom output file
bun start "TypeScript Best Practices" -o typescript-guide.html

# Using a specific model
bun start "Space Exploration" -m google/gemini-2.5-flash-image-preview
```

## Output

The generated HTML file includes:
- Multiple slides with AI-generated content
- AI-generated images for visual appeal
- Interactive navigation (arrow keys or buttons)
- Responsive design for various screen sizes
- Self-contained HTML file ready to share

## Development

### Project Structure

```
ppt-maker/
├── src/
│   ├── cli/          # CLI entry point
│   ├── config/       # Configuration and environment
│   ├── generators/   # Content and HTML generators
│   └── prompts/      # AI prompt templates
├── .env              # Environment variables
├── package.json      # Project dependencies
└── README.md         # This file
```

### Scripts

- `bun run dev` - Run the CLI tool in development mode
- `bun start` - Run the CLI tool
- `bun run build` - Build the project
- `bun run lint` - Check code with Biome
- `bun run format` - Format code with Biome
- `bun run check` - Check and fix code with Biome

## Technologies

- **Runtime:** [Bun](https://bun.sh)
- **AI Provider:** [OpenRouter](https://openrouter.ai)
- **CLI Framework:** Commander.js
- **Code Quality:** Biome
- **Language:** TypeScript

## License

MIT

---

This project was created using `bun init` in bun v1.2.19. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
