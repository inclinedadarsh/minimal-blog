"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A list whose hover highlight glides from row to row instead of blinking
 * on and off. Rows opt in with `data-hover-item`.
 */
const HoverList = ({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) => {
	const rootRef = useRef<HTMLDivElement>(null);
	const highlightRef = useRef<HTMLSpanElement>(null);
	const visible = useRef(false);

	const moveTo = (target: EventTarget) => {
		const root = rootRef.current;
		const highlight = highlightRef.current;
		if (!root || !highlight || !(target instanceof Element)) return null;
		const item = target.closest<HTMLElement>("[data-hover-item]");
		if (!item || !root.contains(item)) return null;

		// Appear in place; only glide when travelling between rows.
		highlight.style.transition = visible.current ? "" : "opacity 200ms";
		highlight.style.transform = `translateY(${item.offsetTop}px)`;
		highlight.style.height = `${item.offsetHeight}px`;
		highlight.style.opacity = "1";
		visible.current = true;
		return item;
	};

	const hide = () => {
		if (highlightRef.current) highlightRef.current.style.opacity = "0";
		visible.current = false;
	};

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: listeners only position a decorative highlight; the rows themselves are the interactive elements
		<div
			ref={rootRef}
			className={cn("relative isolate", className)}
			onPointerOver={e => {
				if (e.pointerType === "mouse") moveTo(e.target);
			}}
			onPointerLeave={hide}
			onFocus={e => {
				if (e.target.matches(":focus-visible")) moveTo(e.target);
			}}
			onBlur={hide}
		>
			<span
				ref={highlightRef}
				aria-hidden
				className="pointer-events-none absolute -inset-x-3 top-0 -z-10 bg-foreground-title/5 opacity-0 transition-[transform,height,opacity] duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)]"
			/>
			{children}
		</div>
	);
};

export default HoverList;
