import { funding, safeUrl } from '@/lib/content';
import PageHeading from '@/components/page-heading';
export const metadata = {
  title: 'Funding',
  description: 'Externally funded research awards and acknowledgment of research support.',
  alternates: { canonical: '/funding/' },
};
const sponsorLogos = {
  NSF: { src: '/images/sponsors/nsf.svg', alt: 'NSF logo', height: 40 },
  UMD: {
    src: '/images/sponsors/umdearborn.png',
    alt: 'University of Michigan-Dearborn logo',
    height: 48,
  },
  RIT: { src: '/images/sponsors/rit.svg', alt: 'RIT logo', height: 22 },
  UMF: {
    src: '/images/sponsors/umflint.png',
    alt: 'University of Michigan-Flint logo',
    height: 48,
  },
  AIIM: {
    src: '/images/sponsors/aiim.png',
    alt: 'AI Institutes at Michigan logo',
    height: 56,
  },
};
const logosFor = (sponsor) => {
  if (sponsor.startsWith('RIT')) return [sponsorLogos.RIT];
  const logos = [];
  if (sponsor.includes('UM-Dearborn')) logos.push(sponsorLogos.UMD);
  if (sponsor.includes('UM-Flint')) logos.push(sponsorLogos.UMF);
  if (sponsor.includes('AI Institutes at Michigan')) logos.push(sponsorLogos.AIIM);
  if (logos.length) return logos;
  return sponsorLogos[sponsor] ? [sponsorLogos[sponsor]] : [];
};
const money = (n) => `$${n.toLocaleString('en-US')}`;

// Group awards by sponsor. NSF comes first, then the others by their most recent award.
function groupBySponsor(rows) {
  const groups = new Map();
  for (const f of rows) {
    if (!groups.has(f.sponsor)) groups.set(f.sponsor, []);
    groups.get(f.sponsor).push(f);
  }
  const list = [...groups.entries()].map(([sponsor, items]) => ({
    sponsor,
    items: items.sort((a, b) => b.start - a.start),
  }));
  return list.sort((a, b) => {
    if (a.sponsor === 'NSF') return -1;
    if (b.sponsor === 'NSF') return 1;
    return b.items[0].start - a.items[0].start;
  });
}

export default function Funding() {
  const groups = groupBySponsor(funding);
  return (
    <>
      <PageHeading title="Funding" />
      <section className="section funding-ack" id="acknowledgment">
        <h2>Acknowledgment</h2>
        <p>
          We gratefully acknowledge the support of the U.S.{' '}
          <a href="https://www.nsf.gov/">National Science Foundation (NSF)</a>, the{' '}
          <a href="https://umflint.edu/">University of Michigan-Flint</a> and the{' '}
          <a href="https://www.rit.edu/">Rochester Institute of Technology (RIT)</a> for the
          research described on this site.
        </p>
        <p className="funding-logos">
          <a href="https://www.nsf.gov/">
            <img
              src="/images/sponsors/nsf.svg"
              alt="National Science Foundation (NSF) logo"
              height="72"
            />
          </a>
          <a href="https://umflint.edu/">
            <img
              src="/images/sponsors/umflint.png"
              alt="University of Michigan-Flint logo"
              height="72"
            />
          </a>
          <a href="https://www.rit.edu/">
            <img
              src="/images/sponsors/rit.svg"
              alt="Rochester Institute of Technology (RIT) logo"
              height="44"
            />
          </a>
        </p>
      </section>
      <section className="section" id="awards">
        {groups.map(({ sponsor, items }) => (
          <div className="funding-group" key={sponsor}>
            {items.map((f) => (
              <article className="funding-item" key={f.id} id={f.id}>
                {logosFor(sponsor).length > 0 && (
                  <div className="funding-logo-row">
                    {logosFor(sponsor).map((logo) => (
                      <img
                        key={logo.src}
                        className="funding-logo"
                        src={logo.src}
                        alt={logo.alt}
                        height={logo.height}
                      />
                    ))}
                  </div>
                )}
                <p className="funding-agency">
                  {sponsor}
                  <span className={`funding-status funding-${f.status}`}>
                    {f.status === 'active' ? 'Active' : 'Completed'}
                  </span>
                </p>
                <h2 className="funding-title">
                  {safeUrl(f.url) ? <a href={safeUrl(f.url)}>{f.title}</a> : f.title}
                </h2>
                <dl className="funding-facts">
                  <div>
                    <dt>Role</dt>
                    <dd>{f.role}</dd>
                  </div>
                  <div>
                    <dt>Award Period</dt>
                    <dd>{f.period}</dd>
                  </div>
                  <div>
                    <dt>Award Amount</dt>
                    <dd>{money(f.amount)}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        ))}
      </section>
      <section className="section funding-thanks" id="research-support">
        <p>
          <strong>Research Support.</strong> We thank our sponsors, collaborators and students for
          making this work possible. Amounts are the total award; the role is Mohamed Wiem Mkaouer’s
          role on the project.
        </p>
      </section>
    </>
  );
}
