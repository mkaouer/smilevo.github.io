import Link from 'next/link';
import { displayVenue } from '@/lib/publications.mjs';

// One bibliography entry in the style of csauthors.net: a coloured edge for the type,
// bold title, authors, then venue and year with links.
export default function PublicationEntry({ paper }) {
  const venue = displayVenue(paper);
  const showYear = !venue.includes(String(paper.year));
  const authors = paper.authorNames?.join(', ') || paper.authors;
  return (
    <article className={`pub-entry tl-edge-${paper.type}`}>
      <h3>
        <Link href={`/publications/${paper.id}/`}>{paper.title}</Link>
      </h3>
      <p className="authors">{authors}</p>
      <p className="pub-venue">
        {venue}
        {showYear && `, ${paper.year}`}
        {paper.status && !['published', 'accepted'].includes(paper.status) && ` (${paper.status})`}
        {paper.award && <span className="award"> · {paper.award}</span>}
      </p>
      <p className="pub-links">
        <Link href={`/publications/${paper.id}/`}>Details</Link>
        {paper.pdf && <a href={paper.pdf}>PDF</a>}
        {paper.doi && <a href={`https://doi.org/${paper.doi}`}>DOI</a>}
      </p>
    </article>
  );
}
