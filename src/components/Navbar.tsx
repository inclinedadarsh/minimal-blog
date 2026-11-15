"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NAV_LINKS } from "@/constants";
import { cn } from "@/lib/utils";

const Navbar = () => {
	const pathname = usePathname();
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	const isActive = (href: string) => {
		if (href === "/") return pathname === "/";
		return pathname.startsWith(href);
	};

	return (
		<nav id="navbar" className="py-5 md:py-10">
			<div className="flex justify-between items-center">
				{/* Mobile menu button */}
				<button
					type="button"
					className="md:hidden p-2 -ml-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
					onClick={() => setIsMenuOpen(!isMenuOpen)}
					aria-label="Toggle menu"
				>
					{isMenuOpen ? <X size={20} /> : <Menu size={20} />}
				</button>

				{/* Desktop navigation */}
				<ul className="hidden md:flex gap-5 md:gap-7">
					{NAV_LINKS.map(link => (
						<li key={link.label}>
							<Link
								className={cn(
									isActive(link.href)
										? "text-foreground-title"
										: "text-foreground-body",
									"hover:text-foreground-title transition-colors font-mono",
								)}
								href={link.href}
								target={link.openInNewTab ? "_blank" : "_self"}
								rel={
									link.openInNewTab
										? "noopener noreferrer"
										: ""
								}
							>
								{link.label}
							</Link>
						</li>
					))}
				</ul>

				<Button
					asChild
					size="sm"
					className="bg-white text-black hover:bg-white/90"
				>
					<Link
						href="https://cal.com/adarshdubey"
						target="_blank"
						rel="noopener noreferrer"
					>
						Let's talk
					</Link>
				</Button>
			</div>

			{/* Mobile navigation */}
			<div
				className={cn(
					"md:hidden",
					isMenuOpen
						? "block absolute top-[4.5rem] left-0 right-0 bg-background border-b border-border p-4"
						: "hidden",
				)}
			>
				<ul className="flex flex-col gap-4">
					{NAV_LINKS.map(link => (
						<li key={link.label}>
							<Link
								className={cn(
									isActive(link.href)
										? "text-foreground-title"
										: "text-foreground-body",
									"hover:text-foreground-title transition-colors block py-2 font-mono",
								)}
								href={link.href}
								target={link.openInNewTab ? "_blank" : "_self"}
								rel={
									link.openInNewTab
										? "noopener noreferrer"
										: ""
								}
								onClick={() => setIsMenuOpen(false)}
							>
								{link.label}
							</Link>
						</li>
					))}
				</ul>
			</div>
		</nav>
	);
};

export default Navbar;
