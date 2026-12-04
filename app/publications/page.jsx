import { papers, people } from '@/lib/content';
import PageHeading from '@/components/page-heading';
import Readership from '@/components/readership';
import PublicationExplorer from '@/components/publication-explorer';
export const metadata = { title: 'Publications', alternates: { canonical: '/publications/' } };
export default function Publications() {
  return (
    <>
      <PageHeading title="Publications" />
      <Readership />
      <PublicationExplorer papers={papers} people={people} />
    </>
  );
}
