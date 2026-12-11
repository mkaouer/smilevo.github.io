import { papers, people } from '@/lib/content';
import PageHeading from '@/components/page-heading';
import Link from 'next/link';
import PublicationExplorer from '@/components/publication-explorer';
export const metadata = { title: 'Publications', alternates: { canonical: '/publications/' } };
export default function Publications() {
  return (
    <>
      <PageHeading title="Publications" />
      <p className="analytics-link">
        <Link href="/publications/analytics/">
          Publications Analytics: readership, world map and timeline →
        </Link>
      </p>
      <PublicationExplorer papers={papers} people={people} />
    </>
  );
}
