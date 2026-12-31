/** The app's launcher icon: a key with a voice on it instead of a letter. */
const KeylessIcon = ({ className }: { className?: string }) => (
	<svg viewBox="29 28 50 54" aria-hidden="true" className={className}>
		<rect x="31" y="32" width="46" height="48" rx="11" fill="#B8401F" />
		<rect x="31" y="30" width="46" height="48" rx="11" fill="#FF6B4A" />
		<path
			d="M41 51v6M47.5 46v16M54 41v26M60.5 46v16M67 51v6"
			fill="none"
			stroke="#17181C"
			strokeWidth="3.6"
			strokeLinecap="round"
		/>
	</svg>
);

export default KeylessIcon;
