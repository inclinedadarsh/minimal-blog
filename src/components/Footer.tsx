import { FOOTER_LINKS } from "@/constants";
import SandRule from "./motion/SandRule";
import TalkButton from "./motion/TalkButton";
import MinimalLink from "./ui/minimal-link";

const Footer = () => {
	return (
		<footer id="footer" className="mt-10 md:mt-16">
			<SandRule />
			<div className="py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
				<TalkButton variant="outline" />
				<div className="flex gap-x-4 md:gap-6">
					{FOOTER_LINKS.map(link => (
						<MinimalLink key={link.label} link={link} />
					))}
				</div>
			</div>
		</footer>
	);
};

export default Footer;
