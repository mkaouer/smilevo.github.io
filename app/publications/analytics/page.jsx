import Link from 'next/link';
import { papers, readership } from '@/lib/content';
import PageHeading from '@/components/page-heading';
import Readership from '@/components/readership';
import WorldMap from '@/components/world-map';
import PublicationTimeline from '@/components/publication-timeline';

export const metadata = {
  title: 'Publications Analytics',
  alternates: { canonical: '/publications/analytics/' },
};

export default function PublicationsAnalytics() {
  const countries = readership.countries || readership.topCountries;
  return (
    <>
      <PageHeading title="Publications Analytics">
        Readership of our open-access papers and how our publication output has grown over time.{' '}
        <Link href="/publications/">Back to all publications</Link>
      </PageHeading>
      <Readership />
      <section className="analytics-section" aria-labelledby="map-title">
        <h2 id="map-title">Downloads around the world</h2>
        <p className="count">
          Open-access downloads by country or region, from the {readership.source}.
        </p>
        <WorldMap countries={countries} />
      </section>
      <section className="analytics-section" aria-labelledby="timeline-heading">
        <h2 id="timeline-heading">Publications timeline</h2>
        <p className="count">Number of publications per year, by type.</p>
        <PublicationTimeline papers={papers} />
      </section>
    </>
  );
}
