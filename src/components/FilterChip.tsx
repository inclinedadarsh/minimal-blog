import { cn } from "@/lib/utils";

/** Toggle chip used for tag filters and tabs. */
const FilterChip = ({
	active,
	className,
	...props
}: React.ComponentProps<"button"> & { active: boolean }) => {
	return (
		<button
			type="button"
			aria-pressed={active}
			className={cn(
				"chip text-sm px-2 py-[3px] font-mono border",
				active
					? "bg-foreground-title/90 text-background"
					: "bg-background text-foreground-title hover:border-foreground-body/40",
				className,
			)}
			{...props}
		/>
	);
};

export default FilterChip;
