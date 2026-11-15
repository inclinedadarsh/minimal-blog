import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { FEATURED_PROJECTS } from "@/constants";
import { hostOf } from "@/lib/utils";
import HoverList from "./motion/HoverList";
import Reveal from "./motion/Reveal";
import SectionHeading from "./SectionHeading";
import MinimalLink from "./ui/minimal-link";

const FeaturedProjects = () => {
	return (
		<Reveal className="mb-10 md:mb-20 space-y-3">
			<SectionHeading title="Selected work">
				<MinimalLink
					link={{ label: "all projects", href: "/projects" }}
				/>
			</SectionHeading>
			<HoverList>
				{FEATURED_PROJECTS.map((project, i) => (
					<Link
						key={project.name}
						href={project.href}
						target="_blank"
						rel="noopener noreferrer"
						data-hover-item
						className="reveal-item flex max-[500px]:flex-col flex-row justify-between max-[500px]:items-start items-center gap-2 md:gap-4 py-4 group outline-none"
						style={{ "--i": i + 2 } as React.CSSProperties}
					>
						<div className="flex flex-col">
							<h3 className="font-medium text-lg text-foreground-title">
								{project.name}
							</h3>
							<p className="text-sm md:text-base text-foreground-body">
								{project.summary}
							</p>
						</div>
						<p className="swap text-sm text-foreground-body max-[500px]:self-end font-mono uppercase tracking-wider font-medium shrink-0">
							<span>{project.kind}</span>
							<span
								aria-hidden
								className="flex items-center gap-1"
							>
								{hostOf(project.href)}
								<ArrowUpRight size={14} />
							</span>
						</p>
					</Link>
				))}
			</HoverList>
		</Reveal>
	);
};

export default FeaturedProjects;
