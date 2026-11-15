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
				{Object.keys(TECHNOLOGIES).map((item, i) => (
					<div
						key={item}
						className="reveal-item"
						style={{ "--i": 2 + i * 0.5 } as React.CSSProperties}
					>
						<Technology name={item as TechnologyNameType} />
					</div>
				))}
			</div>
		</Reveal>
	);
};

export default Technologies;
