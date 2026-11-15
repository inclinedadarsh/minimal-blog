"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/** Height of the band the grains fly through, centred on the rule. */
const BAND = 32;
/** Horizontal bleed so grains can enter from just outside the rule. */
const PAD = 16;
/** One grain per SPACING px; settled grains tile into a solid 1px line. */
const SPACING = 2;
/** Pointer disturbance radius. */
const REACH = 22;

const FLYING = 0;
const LOOSE = 1;
const RESTING = 2;

type Grain = {
	hx: number;
	x: number;
	y: number;
	vx: number;
	vy: number;
	sx: number;
	sy: number;
	delay: number;
	dur: number;
	seed: number;
	size: number;
	state: number;
};

/**
 * A horizontal rule made of sand: grains blow in from the left, settle into
 * a 1px line, and scatter when the pointer brushes past.
 */
const SandRule = ({
	className,
	initialDelay = 0,
}: {
	className?: string;
	/** Extra wait when the rule is already on screen at mount. */
	initialDelay?: number;
}) => {
	const wrapRef = useRef<HTMLDivElement>(null);
	const lineRef = useRef<HTMLDivElement>(null);
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const wrap = wrapRef.current;
		const line = lineRef.current;
		const canvas = canvasRef.current;
		const ctx = canvas?.getContext("2d");
		if (!wrap || !line || !canvas || !ctx) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
			return;

		const grainColor = getComputedStyle(wrap).color;
		const restColor = getComputedStyle(line).backgroundColor;
		const mountedAt = performance.now();

		let grains: Grain[] = [];
		let width = 0;
		let startAt = Number.POSITIVE_INFINITY;
		let started = false;
		let raf = 0;
		let last = 0;

		const build = () => {
			width = wrap.clientWidth;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			canvas.width = Math.round((width + PAD * 2) * dpr);
			canvas.height = Math.round(BAND * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			grains = [];
			for (let hx = 0; hx < width; hx += SPACING) {
				const travel = 30 + Math.random() * 110;
				grains.push({
					hx,
					x: hx,
					y: 0,
					vx: 0,
					vy: 0,
					sx: hx - travel,
					sy: (Math.random() - 0.5) * BAND * 0.6,
					delay: (hx / width) * 450 + Math.random() * 200,
					dur: 450 + Math.random() * 450,
					seed: Math.random() * Math.PI * 2,
					size: 1 + Math.random() * 0.4,
					// After a resize mid-life, skip the entrance.
					state: started ? RESTING : FLYING,
				});
			}
		};

		const frame = (now: number) => {
			const step = Math.min((now - last) / 16.67, 2.5) || 1;
			last = now;
			const t = now - startAt;
			const mid = BAND / 2;
			let busy = false;

			ctx.clearRect(0, 0, width + PAD * 2, BAND);

			// Settled grains: exactly the static rule.
			ctx.globalAlpha = 1;
			ctx.fillStyle = restColor;
			for (const g of grains) {
				if (g.state !== RESTING) continue;
				ctx.fillRect(
					g.hx + PAD,
					mid,
					Math.min(SPACING, width - g.hx),
					1,
				);
			}

			// Grains in the air.
			ctx.fillStyle = grainColor;
			for (const g of grains) {
				if (g.state === RESTING) continue;
				busy = true;
				let alpha: number;

				if (g.state === FLYING) {
					const q = (t - g.delay) / g.dur;
					if (q <= 0) continue;
					if (q >= 1) {
						g.state = RESTING;
						g.x = g.hx;
						g.y = 0;
						continue;
					}
					const air = (1 - q) ** 3;
					g.x = g.hx + (g.sx - g.hx) * air;
					g.y =
						g.sy * air ** 0.5 * (1 - q) +
						Math.sin(g.seed + t * 0.006) * 2.5 * air ** 0.5;
					alpha = Math.min(1, q * 5) * (0.12 + 0.35 * (1 - q));
				} else {
					g.vx = (g.vx + (g.hx - g.x) * 0.03 * step) * 0.9 ** step;
					g.vy = (g.vy - g.y * 0.03 * step) * 0.9 ** step;
					g.x += g.vx * step;
					g.y += g.vy * step;
					const off = Math.abs(g.x - g.hx) + Math.abs(g.y);
					if (off < 0.08 && Math.abs(g.vx) + Math.abs(g.vy) < 0.03) {
						g.state = RESTING;
						g.x = g.hx;
						g.y = 0;
					}
					alpha = 0.12 + Math.min(0.35, off / 40);
				}

				ctx.globalAlpha = alpha;
				ctx.fillRect(g.x + PAD, mid + g.y, g.size, g.size);
			}

			raf = busy ? requestAnimationFrame(frame) : 0;
		};

		const wake = () => {
			if (raf) return;
			last = performance.now();
			raf = requestAnimationFrame(frame);
		};

		const onPointerMove = (e: PointerEvent) => {
			if (!started || e.pointerType === "touch") return;
			const rect = canvas.getBoundingClientRect();
			const px = e.clientX - rect.left - PAD;
			const py = e.clientY - rect.top - BAND / 2;
			if (Math.abs(py) > REACH || px < -REACH || px > width + REACH)
				return;

			const from = Math.max(0, Math.floor((px - REACH) / SPACING));
			const to = Math.min(
				grains.length - 1,
				Math.ceil((px + REACH) / SPACING),
			);
			let hit = false;
			for (let i = from; i <= to; i++) {
				const g = grains[i];
				if (g.state === FLYING) continue;
				const dx = g.x - px;
				const dy = g.y - py || 0.01;
				const d = Math.hypot(dx, dy);
				if (d >= REACH) continue;
				const force = (1 - d / REACH) ** 2 * 1.1;
				g.vx += (dx / d) * force + e.movementX * 0.02;
				g.vy +=
					(dy / d) * force +
					e.movementY * 0.02 +
					(Math.random() - 0.5) * 0.3;
				const speed = Math.hypot(g.vx, g.vy);
				if (speed > 3) {
					g.vx *= 3 / speed;
					g.vy *= 3 / speed;
				}
				g.state = LOOSE;
				hit = true;
			}
			if (hit) wake();
		};

		build();

		const io = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				io.disconnect();
				const now = performance.now();
				const onScreenAtMount = now - mountedAt < 250;
				startAt = now + (onScreenAtMount ? initialDelay : 0);
				started = true;
				wake();
			},
			{ rootMargin: "0px 0px -48px 0px" },
		);
		io.observe(wrap);

		const ro = new ResizeObserver(() => {
			if (wrap.clientWidth === width) return;
			build();
			wake();
		});
		ro.observe(wrap);

		window.addEventListener("pointermove", onPointerMove, {
			passive: true,
		});

		return () => {
			io.disconnect();
			ro.disconnect();
			window.removeEventListener("pointermove", onPointerMove);
			cancelAnimationFrame(raf);
		};
	}, [initialDelay]);

	return (
		<div
			ref={wrapRef}
			aria-hidden
			className={cn(
				"relative h-px w-full text-foreground-title",
				className,
			)}
		>
			<div
				ref={lineRef}
				className="sand-fallback absolute inset-0 bg-border"
			/>
			<canvas
				ref={canvasRef}
				className="pointer-events-none absolute"
				style={{
					left: -PAD,
					top: -BAND / 2,
					width: `calc(100% + ${PAD * 2}px)`,
					height: BAND,
				}}
			/>
		</div>
	);
};

export default SandRule;
