import Link from "next/link";
import { FEATURED_PROJECTS } from "@/constants";
import MinimalLink from "./ui/minimal-link";

const FeaturedProjects = () => {
	return (
		<div className="mb-10 md:mb-20 space-y-3">
			<div className="flex items-center gap-6">
				<h2 className="text-xl font-mono uppercase text-foreground-title shrink-0">
					Selected work
				</h2>
				<div className="w-full h-[1px] bg-border" />
				<MinimalLink
					link={{ label: "all projects", href: "/projects" }}
					className="shrink-0"
				/>
			</div>
			<div>
				{FEATURED_PROJECTS.map(project => (
					<Link
						key={project.name}
						href={project.href}
						target="_blank"
						rel="noopener noreferrer"
						className="flex max-[500px]:flex-col flex-row justify-between max-[500px]:items-start items-center gap-2 md:gap-4 py-4 group"
					>
						<div className="flex flex-col">
							<h3 className="font-medium text-lg text-foreground-title group-hover:text-foreground-body transition-colors">
								{project.name}
							</h3>
							<p className="text-sm md:text-base text-foreground-body">
								{project.summary}
							</p>
						</div>
						<p className="text-sm text-foreground-body max-[500px]:self-end font-mono uppercase tracking-wider font-medium shrink-0">
							{project.kind}
						</p>
					</Link>
				))}
			</div>
		</div>
	);
};

export default FeaturedProjects;
