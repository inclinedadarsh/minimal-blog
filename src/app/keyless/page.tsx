import type { Metadata } from "next";
import BetaSteps from "@/components/keyless/BetaSteps";
import KeylessIcon from "@/components/keyless/KeylessIcon";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import MinimalLink from "@/components/ui/minimal-link";
import YouTubeEmbed from "@/components/ui/youtube-embed";
import {
	KEYLESS_FEEDBACK_EMAIL,
	KEYLESS_REPO,
	KEYLESS_VIDEO,
	TINYASR_REPO,
} from "@/constants/keyless";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
	title: "Keyless beta",
	description:
		"Open source, free to use and completely offline speech to text app that can type in any Android app. Join the beta on Google Play.",
	alternates: { canonical: "/keyless" },
};

const delay = (ms: number) => ({ "--d": ms }) as React.CSSProperties;

const TextLink = ({
	href,
	children,
}: {
	href: string;
	children: React.ReactNode;
}) => (
	<a
		href={href}
		target="_blank"
		rel="noopener noreferrer"
		className="bio-link text-foreground-title"
	>
		{children}
	</a>
);

/** The three claims that matter most, picked out in white. */
const Highlight = ({
	at,
	children,
}: {
	at: number;
	children: React.ReactNode;
}) => (
	<span className="light-up text-white" style={delay(at)}>
		{children}
	</span>
);

const SETUP = [
	{
		term: "Allow the microphone",
		detail: "Open Keyless and tap Allow. It listens only between your tap on the mic button and your tap on done.",
	},
	{
		term: "Switch it on under Accessibility",
		detail: "Tap “Open settings”, read the page and tap “Agree”. In the list, tap Keyless, switch it on and tap “Allow”. This is how Keyless notices your keyboard opening, shows its button and types for you. It doesn't read your screen, and it stays away from password fields.",
	},
	{
		term: "Try it in a chat",
		detail: "Go back to Keyless and tap “Start using Keyless”. Then open any chat, tap the text box, tap the mic button, talk, and tap the check. You can also hold the button while you talk, or drag it somewhere else.",
	},
];

const DETAILS = [
	{
		term: "Your phone",
		detail: "Android 11 or newer, on a 64-bit ARM phone. Nearly every recent one is. iPhones won't work.",
	},
	{
		term: "Your voice",
		detail: "Speech becomes text on the phone and is never sent anywhere. Keyless uses the internet only to download languages.",
	},
	{
		term: "Languages",
		detail: "75 of them. English is built in, and the others are about 30 MB each.",
	},
	{
		term: "App not available",
		detail: "If Google Play says this or “Item not found”, check that you joined the group and the beta with the account the Play Store uses on your phone. If you've only just joined, wait a while and try again.",
	},
	{
		term: "No mic button",
		detail: "Open Keyless and check that Accessibility is on. The button shows only while your keyboard is open, and stays hidden in password and number boxes.",
	},
	{
		term: "Already have the APK",
		detail: "The GitHub version is a separate app, so the beta won't replace it. Uninstall it, or you'll have two mic buttons. Its settings and history go with it.",
	},
	{
		term: "Feedback",
		detail: (
			<>
				Send anything confusing or broken to{" "}
				<a
					href={`mailto:${KEYLESS_FEEDBACK_EMAIL}`}
					className="bio-link text-foreground-title"
				>
					{KEYLESS_FEEDBACK_EMAIL}
				</a>
				, or{" "}
				<TextLink href={`${KEYLESS_REPO}/issues`}>
					open an issue on GitHub
				</TextLink>
				. Include your phone model and the app you were typing in.
			</>
		),
	},
];

const DetailList = ({
	items,
}: {
	items: { term: string; detail: React.ReactNode }[];
}) => (
	<dl>
		{items.map((item, i) => (
			<div
				key={item.term}
				className="reveal-item grid gap-1 py-3 sm:grid-cols-[13rem_1fr] sm:gap-6"
				style={{ "--i": i + 2 } as React.CSSProperties}
			>
				<dt className="font-medium text-foreground-title">
					{item.term}
				</dt>
				<dd className="leading-relaxed text-foreground-body">
					{item.detail}
				</dd>
			</div>
		))}
	</dl>
);

export default function KeylessPage() {
	return (
		<main className="md:mt-5">
			<div className="enter flex items-center gap-3">
				<KeylessIcon className="h-9 w-auto md:h-11" />
				<h1 className="text-3xl md:text-[40px] font-semibold font-serif text-foreground-title">
					Keyless
				</h1>
			</div>
			<p
				className="enter mt-6 max-w-2xl leading-[165%] text-foreground-body"
				style={delay(100)}
			>
				<Highlight at={400}>Open source</Highlight>,{" "}
				<Highlight at={550}>free to use</Highlight> and{" "}
				<Highlight at={700}>completely offline</Highlight> speech to
				text app that can type in any Android app. Powered by{" "}
				<TextLink href={TINYASR_REPO}>TinyASR</TextLink>, Telegram's
				speech recognition engine.
			</p>
			<div
				className="enter mt-6 mb-10 flex flex-wrap items-center gap-6"
				style={delay(180)}
			>
				<a
					href="#join"
					className={cn(
						buttonVariants({ size: "lg" }),
						"rounded-none",
					)}
				>
					Join the beta
				</a>
				<MinimalLink
					link={{
						label: "source code",
						href: KEYLESS_REPO,
						openInNewTab: true,
					}}
				/>
			</div>

			<div className="enter mb-14 md:mb-20" style={delay(260)}>
				<YouTubeEmbed
					embedLink={KEYLESS_VIDEO}
					title="Introducing Keyless"
				/>
			</div>

			<section id="join" className="mb-14 scroll-mt-8 md:mb-20">
				<Reveal>
					<SectionHeading title="Join the beta" />
					<p
						className="reveal-item mt-4 max-w-2xl leading-relaxed text-foreground-body"
						style={{ "--i": 1 } as React.CSSProperties}
					>
						Three steps, in this order. Use the same Google account
						for all of them: the one the Play Store uses on your
						phone. Once you're in, please keep Keyless installed and
						stay in the beta for at least 14 days, using it a few
						times a week.
					</p>
					<BetaSteps />
				</Reveal>
			</section>

			<section className="mb-14 md:mb-20">
				<Reveal className="space-y-3">
					<SectionHeading title="First run" />
					<DetailList items={SETUP} />
				</Reveal>
			</section>

			<section className="mb-10 md:mb-20">
				<Reveal className="space-y-3">
					<SectionHeading title="Good to know" />
					<DetailList items={DETAILS} />
				</Reveal>
			</section>
		</main>
	);
}
