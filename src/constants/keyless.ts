/** Everything the /keyless page links to. */
export const KEYLESS_REPO = "https://github.com/inclinedadarsh/keyless";

export const KEYLESS_VIDEO =
	"https://www.youtube-nocookie.com/embed/Zw8OnzXVzRs";

export const TINYASR_REPO = "https://github.com/dkaraush/tinyasr";

export const KEYLESS_FEEDBACK_EMAIL = "adarshjdubey@gmail.com";

/**
 * The three links behind the beta, in the order testers need them. A step
 * whose link is still `null` shows as "Link coming soon" on the page.
 */
export const KEYLESS_BETA_LINKS: Record<
	"group" | "optIn" | "install",
	string | null
> = {
	/**
	 * Google Group whose members may join the test. The About page, because the
	 * group's main page shows non-members a permission error.
	 */
	group: "https://groups.google.com/g/keyless/about",
	/** Opt-in page, from Play Console → Closed testing → Testers. */
	optIn: "https://play.google.com/apps/testing/com.infiniteants.keyless",
	/** The app's Google Play listing. */
	install:
		"https://play.google.com/store/apps/details?id=com.infiniteants.keyless",
};
