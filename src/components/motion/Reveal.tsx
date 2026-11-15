"use client";

import { useEffect, useRef } from "react";

/**
 * Marks its subtree as in view once it scrolls on screen. The motion itself
 * lives in globals.css (`.reveal-item`, `.title-char`), staggered by `--i`.
 */
const Reveal = ({
	children,
	className,
	initialDelay = 0,
}: {
	children: React.ReactNode;
	className?: string;
	/** Extra wait when the section is already on screen at mount. */
	initialDelay?: number;
}) => {
	const ref = useRef<HTMLDivElement>(null);

	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const mountedAt = performance.now();

		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				io.disconnect();
				if (performance.now() - mountedAt < 250 && initialDelay) {
					el.style.setProperty("--reveal-delay", `${initialDelay}ms`);
				}
				el.dataset.inview = "true";
			},
			{ rootMargin: "0px 0px -48px 0px" },
		);
		io.observe(el);
		return () => io.disconnect();
	}, [initialDelay]);

	return (
		<div ref={ref} data-reveal className={className}>
			{children}
		</div>
	);
};

export default Reveal;
