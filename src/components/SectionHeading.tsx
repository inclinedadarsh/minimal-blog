import { cn } from "@/lib/utils";
import SandRule from "./motion/SandRule";

/** Deterministic scatter so server and client agree on where letters start. */
const scatter = (i: number, salt: number) => {
	const n = Math.sin((i + 1) * 12.9898 + salt * 78.233) * 43758.5453;
	return (n - Math.floor(n)) * 2 - 1;
};

/**
 * Section title whose letters drift together like dust, followed by a rule
 * of sand. Must sit inside a `Reveal`.
 */
const SectionHeading = ({
	title,
	children,
	className,
	initialDelay,
}: {
	title: string;
	/** Optional trailing link, shown after the rule. */
	children?: React.ReactNode;
	className?: string;
	initialDelay?: number;
}) => {
	return (
		<div className={cn("flex items-center gap-6", className)}>
			<h2
				aria-label={title}
				className="text-xl font-mono uppercase text-foreground-title shrink-0"
			>
				{Array.from(title).map((char, i) => (
					<span
						// biome-ignore lint/suspicious/noArrayIndexKey: static title, order never changes
						key={i}
						aria-hidden
						className="title-char"
						style={
							{
								"--i": i,
								"--dx": `${(scatter(i, 1) * 6).toFixed(1)}px`,
								"--dy": `${(scatter(i, 2) * 4).toFixed(1)}px`,
							} as React.CSSProperties
						}
					>
						{char === " " ? "\u00A0" : char}
					</span>
				))}
			</h2>
			<SandRule initialDelay={initialDelay} />
			{children && (
				<div
					className="reveal-item shrink-0"
					style={{ "--i": 4 } as React.CSSProperties}
				>
					{children}
				</div>
			)}
		</div>
	);
};

export default SectionHeading;
