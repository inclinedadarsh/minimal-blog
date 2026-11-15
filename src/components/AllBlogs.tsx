"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { BlogMetadata } from "@/lib/blogs";
import BlogItem from "./BlogItem";
import FilterChip from "./FilterChip";

/** Rows past this one share a delay, so a long list never keeps you waiting. */
const MAX_STAGGER = 10;

export default function AllBlogsClient({
	allBlogs,
	tags,
}: {
	allBlogs: BlogMetadata[];
	tags: string[];
}) {
	const searchParams = useSearchParams();
	const [selectedTag, setSelectedTag] = useState<string | undefined>(
		undefined,
	);

	// Read the tag from URL on component mount
	useEffect(() => {
		const tagFromUrl = searchParams.get("tag");
		if (tagFromUrl) {
			setSelectedTag(tagFromUrl);
		}
	}, [searchParams]);

	// Only the first load waits for the title and chips; a tag click answers
	// straight away.
	const [picked, setPicked] = useState(false);
	const pick = (tag?: string) => {
		setPicked(true);
		setSelectedTag(tag);
	};

	const blogs = useMemo(() => {
		if (!selectedTag) return allBlogs;
		return allBlogs.filter(blog => blog.tags.includes(selectedTag));
	}, [allBlogs, selectedTag]);

	return (
		<div className="space-y-8">
			{tags.length > 0 && (
				<div
					className="enter flex flex-wrap gap-2"
					style={{ "--d": 100 } as React.CSSProperties}
				>
					<FilterChip active={!selectedTag} onClick={() => pick()}>
						All
					</FilterChip>
					{tags.map(t => (
						<FilterChip
							key={t}
							active={selectedTag === t}
							onClick={() => pick(t)}
						>
							{t}
						</FilterChip>
					))}
				</div>
			)}
			{/* Re-keyed per tag so the filtered list settles in afresh. */}
			<div
				key={selectedTag ?? "all"}
				className="focus-list space-y-6 md:space-y-4"
			>
				{blogs.map((blog, i) => (
					<div
						key={blog.slug}
						className="enter"
						style={
							{
								"--d": picked
									? Math.min(i, MAX_STAGGER) * 25
									: 180 + Math.min(i, MAX_STAGGER) * 40,
							} as React.CSSProperties
						}
					>
						<BlogItem blog={blog} />
					</div>
				))}
			</div>
		</div>
	);
}
