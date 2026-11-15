import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const blogsDirectory = path.join(process.cwd(), "src/blogs");

export type BlogMetadata = {
	title: string;
	datePublished: string;
	slug: string;
	seoTitle?: string;
	seoDescription?: string;
	tags: string[];
	notebookLM?: string;
	/** Estimated at 220 words per minute. */
	readingMinutes: number;
};

export async function getAllBlogs(): Promise<BlogMetadata[]> {
	const fileNames = await fs.readdir(blogsDirectory);
	const allBlogsData = await Promise.all(
		fileNames.map(async fileName => {
			// Remove ".md" from file name to get slug
			const slug = fileName.replace(/\.md$/, "");

			// Read markdown file as string
			const fullPath = path.join(blogsDirectory, fileName);
			const fileContents = await fs.readFile(fullPath, "utf8");

			// Use gray-matter to parse the post metadata section
			const { data, content } = matter(fileContents);
			const words = content.trim().split(/\s+/).length;

			return {
				slug,
				title: data.title,
				datePublished: data.datePublished,
				seoTitle: data.seoTitle,
				seoDescription: data.seoDescription,
				tags: data.tags || [],
				notebookLM: data.notebookLM,
				readingMinutes: Math.max(1, Math.round(words / 220)),
			};
		}),
	);

	// Sort posts by date
	return allBlogsData.sort((a, b) => {
		return (
			new Date(b.datePublished).getTime() -
			new Date(a.datePublished).getTime()
		);
	});
}

export async function getBlogBySlug(slug: string) {
	const fullPath = path.join(blogsDirectory, `${slug}.md`);

	try {
		const fileContents = await fs.readFile(fullPath, "utf8");

		// Use gray-matter to parse the post metadata section
		const { data, content } = matter(fileContents);

		return {
			slug,
			content,
			title: data.title,
			datePublished: data.datePublished,
			seoTitle: data.seoTitle,
			seoDescription: data.seoDescription,
			tags: data.tags || [],
			notebookLM: data.notebookLM || "",
			ogTitle: data.ogTitle,
		};
	} catch (error: unknown) {
		if (
			error &&
			typeof error === "object" &&
			"code" in error &&
			error.code === "ENOENT"
		) {
			return null;
		}
		throw error;
	}
}

// New function to get all unique tags
export async function getAllTags(): Promise<string[]> {
	const blogs = await getAllBlogs();
	const tags = new Set<string>();
	for (const blog of blogs) {
		for (const tag of blog.tags) {
			tags.add(tag);
		}
	}
	return Array.from(tags).sort();
}

// New function to get blogs by tag
export async function getBlogsByTag(tag: string): Promise<BlogMetadata[]> {
	const blogs = await getAllBlogs();
	return blogs.filter(blog => blog.tags.includes(tag));
}
