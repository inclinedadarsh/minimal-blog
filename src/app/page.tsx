import Experience from "@/components/Experience";
import FeaturedProjects from "@/components/FeaturedProjects";
import Header from "@/components/Header";
import TopBlogs from "@/components/TopBlogs";

export default async function Home() {
	return (
		<main className="md:mt-5">
			<Header />
			<Experience />
			<FeaturedProjects />
			<TopBlogs />
		</main>
	);
}
