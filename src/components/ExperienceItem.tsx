import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { hostOf } from "@/lib/utils";
import type { ExperienceItemType } from "@/types";

const ExperienceItem = ({
	companyName,
	companyLogo,
	workTitle,
	workDuration,
	compnayWebsite,
}: ExperienceItemType) => {
	return (
		<Link
			href={compnayWebsite}
			target="_blank"
			rel="noopener noreferrer"
			data-hover-item
			className="flex max-[500px]:flex-col flex-row justify-between max-[500px]:items-start items-center gap-2 md:gap-4 py-4 group outline-none"
		>
			<div className="flex items-center gap-4">
				<Image
					src={companyLogo}
					alt={companyName}
					className="w-10 h-10 border border-border rounded-full group-hover:scale-110 transition-all duration-300"
				/>
				<div className="flex flex-col">
					<h3 className="font-medium text-lg text-foreground-title">
						{companyName}
					</h3>
					<p className="text-sm md:text-base text-foreground-body">
						{workTitle}
					</p>
				</div>
			</div>
			<p className="swap text-sm text-foreground-body max-[500px]:self-end font-mono uppercase tracking-wider font-medium">
				<span className="flex items-center gap-2.5">
					{workDuration.includes("Present") && (
						<span aria-hidden className="live-dot" />
					)}
					{workDuration}
				</span>
				<span aria-hidden className="flex items-center gap-1">
					{hostOf(compnayWebsite)}
					<ArrowUpRight size={14} />
				</span>
			</p>
		</Link>
	);
};

export default ExperienceItem;
