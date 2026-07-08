import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import {
  Currently,
  Projects,
  Story,
  NotesPreview,
  Footer,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Currently />
        <Projects />
        <Story />
        <NotesPreview />
      </main>
      <Footer />
    </>
  );
}
