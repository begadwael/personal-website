import Nav from "@/components/Nav";
import NotesList from "@/components/NotesList";
import { Footer } from "@/components/Sections";
import { getNotes } from "@/lib/notes";

export const metadata = {
  title: "Notes — Begad Moussa",
  description: "Occasional writing about building software.",
};

export default function NotesPage() {
  const notes = getNotes().map(({ slug, title, date, excerpt }) => ({
    slug,
    title,
    date,
    excerpt,
  }));
  return (
    <>
      <Nav />
      <main>
        <section>
          <div className="wrap">
            <div className="section-head">
              <span className="eyebrow">The notes</span>
              <h2>Occasional writing</h2>
              <span className="annotation">When something&apos;s worth writing down</span>
            </div>
            <NotesList notes={notes} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
