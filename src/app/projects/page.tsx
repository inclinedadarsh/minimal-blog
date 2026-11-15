"use client";

import { Suspense, useState } from "react";
import FilterChip from "@/components/FilterChip";
import Projects from "@/components/Projects";
import Technologies from "@/components/Technologies";
import ToyProjectsClient from "@/components/ToyProjects";

type Tab = "portfolio" | "experiments";

export default function ProjectsPage() {
	const [activeTab, setActiveTab] = useState<Tab>("portfolio");
	// Only the first load waits for the title and tabs; a tab click answers
	// straight away.
	const [switched, setSwitched] = useState(false);
	const switchTo = (tab: Tab) => {
		setSwitched(true);
		setActiveTab(tab);
	};

	return (
		<main className="md:mt-5">
			<h1 className="enter text-3xl md:text-[40px] font-semibold font-serif mb-8 md:mb-12 text-foreground-title">
				Projects
			</h1>
			<div
				className="enter flex gap-2 mb-8"
				style={{ "--d": 100 } as React.CSSProperties}
			>
				<FilterChip
					active={activeTab === "portfolio"}
					onClick={() => switchTo("portfolio")}
					className="px-3 py-[5px]"
				>
					Portfolio
				</FilterChip>
				<FilterChip
					active={activeTab === "experiments"}
					onClick={() => switchTo("experiments")}
					className="px-3 py-[5px]"
				>
					Experiments
				</FilterChip>
			</div>
			{activeTab === "portfolio" ? (
				<Projects initialDelay={switched ? 0 : 180} />
			) : (
				<Suspense fallback={<div>Loading...</div>}>
					<ToyProjectsClient />
				</Suspense>
			)}
			<Technologies />
		</main>
	);
}
