import { ArrowUpRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { KEYLESS_BETA_LINKS } from "@/constants/keyless";
import { cn } from "@/lib/utils";

const STEPS = [
	{
		title: "Join the Google Group",
		body: "Sign in with your Google account and tap “Join group”. Google Play only lets members into the beta.",
		action: "Join the group",
		href: KEYLESS_BETA_LINKS.group,
	},
	{
		title: "Become a tester",
		body: "Open the beta page on Google Play and tap “Become a tester”.",
		action: "Become a tester",
		href: KEYLESS_BETA_LINKS.optIn,
	},
	{
		title: "Install Keyless",
		body: "Open this one on your Android phone and tap “Install”. Updates arrive through Google Play.",
		action: "Install from Google Play",
		href: KEYLESS_BETA_LINKS.install,
	},
];

const BetaSteps = () => (
	<ol>
		{STEPS.map((step, i) => (
			<li
				key={step.title}
				className="reveal-item flex gap-4 border-b border-border py-6 last:border-b-0 sm:gap-6"
				style={{ "--i": i + 2 } as React.CSSProperties}
			>
				<span
					aria-hidden
					className="w-6 shrink-0 font-mono text-lg text-foreground-body"
				>
					{i + 1}
				</span>
				<div className="flex grow flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
					<div>
						<h3 className="text-lg font-medium text-foreground-title">
							{step.title}
						</h3>
						<p className="mt-1 max-w-md leading-relaxed text-foreground-body">
							{step.body}
						</p>
					</div>
					{step.href ? (
						<a
							href={step.href}
							target="_blank"
							rel="noopener noreferrer"
							className={cn(
								buttonVariants({ size: "lg" }),
								"group rounded-none",
							)}
						>
							{step.action}
							<span className="overflow-hidden">
								<ArrowUpRight className="arrow-loop" />
							</span>
						</a>
					) : (
						<span className="inline-flex h-10 shrink-0 items-center border border-dashed border-border px-4 text-sm text-foreground-body">
							Link coming soon
						</span>
					)}
				</div>
			</li>
		))}
	</ol>
);

export default BetaSteps;
