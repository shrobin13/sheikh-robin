import { Cast } from "@/components/home/Cast";
import { Credits } from "@/components/home/Credits";
import { FilmStrip } from "@/components/home/FilmStrip";
import { Hero } from "@/components/home/Hero";
import { LatestWriting } from "@/components/home/LatestWriting";
import { Stats } from "@/components/home/Stats";
import { Marquee } from "@/components/motion/Marquee";
import { Preloader } from "@/components/motion/Preloader";
import { TitleCard } from "@/components/motion/TitleCard";
import { getAllPosts, getAllProjects } from "@/lib/content";

export default function HomePage() {
  const projects = getAllProjects();
  const allPosts = getAllPosts();
  const publishedPosts = allPosts.filter((post) => !post.draft);
  const featuredPosts = publishedPosts.length > 0 ? publishedPosts : allPosts;

  return (
    <>
      <Preloader />
      <Hero />
      <TitleCard scene="SCENE 02 — WORK" line="Selected reels." />
      <FilmStrip projects={projects} />
      {featuredPosts.length > 0 && (
        <>
          <TitleCard scene="SCENE 03 — WRITING" line="Field notes." />
          <LatestWriting posts={featuredPosts} />
        </>
      )}
      <TitleCard scene="SCENE 04 — THE CAST" line="Every skill shipped." />
      <Cast />
      <TitleCard scene="SCENE 05 — NUMBERS" line="Measured in solves." />
      <Stats />
      <Marquee />
      <Credits />
    </>
  );
}
