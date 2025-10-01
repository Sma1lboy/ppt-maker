export interface Slide {
	title: string;
	content: string[];
	notes?: string;
}

export interface Presentation {
	title: string;
	author?: string;
	slides: Slide[];
}

export interface GeneratorOptions {
	query: string;
	output?: string;
	theme?: "dark" | "light" | "blue";
	model?: string;
}
