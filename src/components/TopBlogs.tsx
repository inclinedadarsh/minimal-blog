import { getAllBlogs } from "@/lib/blogs";
import BlogItem from "./BlogItem";
import Reveal from "./motion/Reveal";
import SectionHeading from "./SectionHeading";
import MinimalLink from "./ui/minimal-link";

export default async function TopBlogs() {
	const allBlogs = await getAllBlogs();
	const blogs = allBlogs.slice(0, 5);

	return (
		<Reveal className="mb-5 md:mb-10">
			<SectionHeading title="Blog Posts" className="mb-4">
				<MinimalLink link={{ label: "all blogs", href: "/blogs" }} />
			</SectionHeading>
			<div className="focus-list">
				{blogs.map((blog, i) => (
					<div
						key={blog.slug}
						className="reveal-item"
						style={{ "--i": i + 2 } as React.CSSProperties}
					>
						<BlogItem blog={blog} className="py-3 md:py-2" />
					</div>
				))}
			</div>
		</Reveal>
	);
}
