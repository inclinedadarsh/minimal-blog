import Link from "next/link";
import type { BlogMetadata } from "@/lib/blogs";
import { cn } from "@/lib/utils";

const BlogItem = ({
	blog,
	className,
}: {
	blog: BlogMetadata;
	className?: string;
}) => {
	const d = new Date(blog.datePublished);

	const formatted = `${d.toLocaleString("en-US", {
		month: "short",
		timeZone: "UTC",
	})} ${String(d.getUTCDate()).padStart(2, "0")}, ${d.getUTCFullYear()}`;

	return (
		<Link
			key={blog.slug}
			data-row
			className={cn(
				"flex flex-col md:flex-row items-baseline gap-1 md:gap-4 group outline-none",
				className,
			)}
			href={`/blogs/${blog.slug}`}
		>
			<h3 className="text-foreground-title font-medium text-pretty grow">
				{blog.title}
			</h3>
			<div className="flex gap-4 text-foreground-body font-mono uppercase tracking-wider font-medium text-sm min-w-fit relative -top-px">
				{blog.tags.length > 0 && <span>{blog.tags.join(" · ")}</span>}
				<span className="swap">
					<time dateTime={blog.datePublished}>{formatted}</time>
					<span aria-hidden>{blog.readingMinutes} min read</span>
				</span>
			</div>
		</Link>
	);
};

export default BlogItem;
