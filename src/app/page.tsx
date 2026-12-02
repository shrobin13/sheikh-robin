import { Cast } from "@/components/home/Cast";
import { Credits } from "@/components/home/Credits";
import { FilmStrip } from "@/components/home/FilmStrip";
import { Hero } from "@/components/home/Hero";
import { LatestWriting } from "@/components/home/LatestWriting";
import { Stats } from "@/components/home/Stats";
import { Marquee } from "@/components/motion/Marquee";
import { Preloader } from "@/components/motion/Preloader";
import { getAllPosts, getAllProjects } from "@/lib/content";

export default function HomePage() {
  const projects = getAllProjects();
  const posts = getAllPosts();

  return (
    <>
      <Preloader />
      <Hero />
      <FilmStrip projects={projects} />
      <LatestWriting posts={posts} />
      <Cast />
      <Stats />
      <Marquee />
      <Credits />
    </>
  );
}
