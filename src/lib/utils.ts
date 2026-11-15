import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs));
}

/** "https://www.example.com/a/b" → "example.com" */
export function hostOf(href: string) {
	return new URL(href).hostname.replace(/^www\./, "");
}
