"use client";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { TOY_PROJECTS } from "@/constants";
import FilterChip from "./FilterChip";
import Reveal from "./motion/Reveal";
import ToyItem from "./ToyItem";

/** Rows past this one share a delay, so a long list never keeps you waiting. */
const MAX_STAGGER = 8;

export default function ToyProjectsClient() {
	const searchParams = useSearchParams();
	const [selectedTag, setSelectedTag] = useState<string | undefined>(
		undefined,
	);

	useEffect(() => {
		const tagFromUrl = searchParams.get("tag");
		if (tagFromUrl) {
			setSelectedTag(tagFromUrl);
		}
	}, [searchParams]);

	const allTags = useMemo(() => {
		const tagSet = new Set<string>();
		for (const p of TOY_PROJECTS) {
			for (const t of p.tags ?? []) {
				tagSet.add(t);
			}
		}
		return Array.from(tagSet).sort();
	}, []);

	const filteredProjects = useMemo(() => {
		if (!selectedTag) return TOY_PROJECTS;
		return TOY_PROJECTS.filter(p => p.tags?.includes(selectedTag));
	}, [selectedTag]);

	return (
		<div className="space-y-6 md:space-y-5 mb-5 md:mb-10">
			{allTags.length > 0 && (
				<div className="swap-in flex flex-wrap gap-2">
					<FilterChip
						active={!selectedTag}
						onClick={() => setSelectedTag(undefined)}
					>
						All
					</FilterChip>
					{allTags.map(tag => (
						<FilterChip
							key={tag}
							active={selectedTag === tag}
							onClick={() => setSelectedTag(tag)}
						>
							{tag}
						</FilterChip>
					))}
				</div>
			)}
			{/* Re-keyed per tag so the filtered list settles in afresh. */}
			<Reveal key={selectedTag ?? "all"}>
				{filteredProjects.map((project, i) => (
					<ToyItem
						key={project.name}
						{...project}
						className="reveal-item"
						style={
							{
								"--i": Math.min(i, MAX_STAGGER),
							} as React.CSSProperties
						}
					/>
				))}
			</Reveal>
		</div>
	);
}
