import { EXPERIENCE_ITEMS } from "@/constants";
import ExperienceItem from "./ExperienceItem";
import HoverList from "./motion/HoverList";
import Reveal from "./motion/Reveal";
import SectionHeading from "./SectionHeading";

/** On first load, wait for the hero sequence before this section follows. */
const AFTER_HERO = 350;

const Experience = () => {
	return (
		<Reveal className="mb-10 md:mb-20 space-y-3" initialDelay={AFTER_HERO}>
			<SectionHeading
				title="Career highlights"
				initialDelay={AFTER_HERO}
			/>
			<HoverList>
				{EXPERIENCE_ITEMS.map((item, i) => (
					<div
						key={item.companyName}
						className="reveal-item"
						style={{ "--i": i + 2 } as React.CSSProperties}
					>
						<ExperienceItem {...item} />
					</div>
				))}
			</HoverList>
		</Reveal>
	);
};

export default Experience;
