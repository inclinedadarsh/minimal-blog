import { PROJECTS } from "@/constants";
import Reveal from "./motion/Reveal";
import ProjectItem from "./ProjectItem";

const Projects = ({
	initialDelay = 0,
}: {
	/** Extra wait on first load, so the page title and tabs land first. */
	initialDelay?: number;
}) => {
	return (
		<div className="mb-5 md:mb-10 grid gap-5 grid-cols-1 md:grid-cols-2">
			{PROJECTS.map((project, i) => (
				// One Reveal per card: each settles in as it scrolls on screen,
				// and the right-hand column follows a beat behind the left.
				<Reveal key={project.name} initialDelay={initialDelay}>
					<div
						className="reveal-item"
						style={{ "--i": i % 2 } as React.CSSProperties}
					>
						<ProjectItem {...project} />
					</div>
				</Reveal>
			))}
		</div>
	);
};

export default Projects;
