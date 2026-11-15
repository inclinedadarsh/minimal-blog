import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const LABEL = "Let's talk";
const HOVER_LABEL = "Pick a time";

const chars = (text: string, offset = 0) =>
	Array.from(text).map((char, i) => (
		<span
			// biome-ignore lint/suspicious/noArrayIndexKey: static label, order never changes
			key={i}
			className="talk-char"
			style={{ "--i": i + offset } as React.CSSProperties}
		>
			{char === " " ? "\u00A0" : char}
		</span>
	));

/**
 * The booking call to action. On hover its label rolls over, letter by
 * letter, to say what a click does.
 */
const TalkButton = ({
	variant = "solid",
	className,
}: {
	variant?: "solid" | "outline";
	className?: string;
}) => {
	return (
		<Link
			href="https://cal.com/adarshdubey"
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`${LABEL}: ${HOVER_LABEL.toLowerCase()} on cal.com`}
			className={cn(
				"talk inline-flex w-fit items-center justify-center whitespace-nowrap outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
				variant === "solid"
					? "h-8 bg-white px-3 text-sm font-medium text-black"
					: "border border-border px-2 py-1 leading-[150%] text-foreground-title transition-colors hover:border-foreground-body/40",
				className,
			)}
		>
			<span aria-hidden className="talk-stack">
				<span className="talk-row talk-row-base">{chars(LABEL)}</span>
				<span className="talk-row talk-row-alt">
					{chars(HOVER_LABEL)}
					<span
						className="talk-char ml-1"
						style={
							{ "--i": HOVER_LABEL.length } as React.CSSProperties
						}
					>
						<ArrowUpRight size={14} strokeWidth={2.25} />
					</span>
				</span>
			</span>
		</Link>
	);
};

export default TalkButton;
