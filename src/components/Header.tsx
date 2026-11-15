import Link from "next/link";
import { HEADER_LINKS } from "@/constants";
import { hostOf } from "@/lib/utils";
import MinimalLink from "./ui/minimal-link";

const delay = (ms: number) => ({ "--d": ms }) as React.CSSProperties;

/** Inline link in the bio; on hover it shows where it leads. */
const BioLink = ({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) => (
	<Link
		href={href}
		target="_blank"
		rel="noopener noreferrer"
		data-host={hostOf(href)}
		className="bio-link"
	>
		{children}
	</Link>
);

const Header = () => {
	return (
		<div>
			<div className="enter flex gap-3 items-end">
				<h1 className="text-3xl md:text-[40px] font-semibold font-serif text-foreground-title">
					Adarsh Dubey
				</h1>
				<span className="hidden sm:block text-foreground-body font-mono uppercase tracking-wider font-medium text-sm">
					{"{"}AI Full Stack Engineer{"}"}
				</span>
			</div>
			<div
				className="enter mt-8 flex gap-x-4 md:gap-6 flex-wrap"
				style={delay(100)}
			>
				{HEADER_LINKS.map(link => (
					<MinimalLink key={link.label} link={link} />
				))}
			</div>
			<p
				className="enter mt-2 mb-10 md:mb-20 text-foreground-body leading-[165%] max-w-2xl"
				style={delay(180)}
			>
				AI full stack engineer who loves building end-to-end products.
				I'm the{" "}
				<span
					className="light-up text-foreground-title"
					style={delay(500)}
				>
					Director of Engineering at{" "}
					<BioLink href="https://wemakedevs.org">WeMakeDevs</BioLink>
				</span>
				, I completed the{" "}
				<span
					className="light-up text-foreground-title"
					style={delay(650)}
				>
					<BioLink href="https://summerofcode.withgoogle.com/archive/2025/projects/6ep1Zcf2">
						GSoC '25 program
					</BioLink>{" "}
					with Google DeepMind
				</span>
				, and these days I'm{" "}
				<span
					className="light-up text-foreground-title"
					style={delay(800)}
				>
					exploring the tangents of AI from{" "}
					<BioLink href="https://tangentlab.xyz">Tangent Lab</BioLink>
				</span>
				. I speak at tech meetups, write blogs, and when I'm not lost in
				code, I'm probably playing badminton or enjoying misal pav.
			</p>
		</div>
	);
};

export default Header;
