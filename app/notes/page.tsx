import Nav from "@/components/Nav";
import NotesList from "@/components/NotesList";
import { Footer } from "@/components/Sections";
import { getNotes } from "@/lib/notes";

export const metadata = {
  title: "notes — begad moussa",
  description: "occasional writing about building software.",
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
              <span className="eyebrow">the notes</span>
              <h2>occasional writing</h2>
              <span className="annotation">when something&apos;s worth writing down</span>
            </div>
            <NotesList notes={notes} />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
