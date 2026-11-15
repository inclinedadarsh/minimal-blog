import { TECHNOLOGIES } from "@/constants";
import type { TechnologyNameType } from "@/types";
import Reveal from "./motion/Reveal";
import SectionHeading from "./SectionHeading";
import Technology from "./Technology";

const Technologies = () => {
	return (
		<Reveal>
			<SectionHeading title="Technologies" className="mb-6" />
			<div className="flex flex-wrap gap-2">
				{Object.keys(TECHNOLOGIES).map(item => (
					<Technology key={item} name={item as TechnologyNameType} />
				))}
			</div>
		</Reveal>
	);
};

export default Technologies;
