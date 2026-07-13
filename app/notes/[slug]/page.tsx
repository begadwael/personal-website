import Link from "next/link";
import { notFound } from "next/navigation";
import { marked } from "marked";
import Nav from "@/components/Nav";
import { Footer } from "@/components/Sections";
import { getNote, getNotes } from "@/lib/notes";

export function generateStaticParams() {
  return getNotes().map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNote(slug);
  return { title: note ? `${note.title} — Begad Moussa` : "Note not found" };
}

export default async function NotePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const html = marked.parse(note.content) as string;

  return (
    <>
      <Nav />
      <main>
        <article className="article">
          <Link href="/notes" className="article-back">
            ← Back to notes
          </Link>
          <h1>{note.title}</h1>
          <span className="article-date">{note.date}</span>
          <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
        </article>
      </main>
      <Footer />
    </>
  );
}
