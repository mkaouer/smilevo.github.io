// Helpers for the Publications Analytics page.

// Dashboard country names that differ from the map's (Natural Earth) names.
export const MAP_NAME = {
  'United States': 'United States of America',
  'Russian Federation': 'Russia',
  'Korea, Republic of': 'South Korea',
  'South Korea': 'South Korea',
  'Korea (South)': 'South Korea',
  'Viet Nam': 'Vietnam',
  Czechia: 'Czechia',
  'Czech Republic': 'Czechia',
  'Hong Kong SAR China': 'Hong Kong',
  Türkiye: 'Turkey',
  Turkiye: 'Turkey',
  Iran: 'Iran',
  'Iran, Islamic Republic of': 'Iran',
  Syria: 'Syria',
  'Bosnia and Herzegovina': 'Bosnia and Herz.',
  'North Macedonia': 'Macedonia',
  'Dominican Republic': 'Dominican Rep.',
  'Democratic Republic of the Congo': 'Dem. Rep. Congo',
  'Congo (Kinshasa)': 'Dem. Rep. Congo',
  'Republic of the Congo': 'Congo',
  "Cote d'Ivoire": "Côte d'Ivoire",
  'Ivory Coast': "Côte d'Ivoire",
  Eswatini: 'eSwatini',
  Swaziland: 'eSwatini',
  'Central African Republic': 'Central African Rep.',
  'Equatorial Guinea': 'Eq. Guinea',
  'South Sudan': 'S. Sudan',
  'Western Sahara': 'W. Sahara',
  'Solomon Islands': 'Solomon Is.',
  'Falkland Islands': 'Falkland Is.',
  'Palestinian Territory': 'Palestine',
  'Palestine, State of': 'Palestine',
  Laos: 'Laos',
  "Lao People's Democratic Republic": 'Laos',
  Brunei: 'Brunei',
  Myanmar: 'Myanmar',
  Burma: 'Myanmar',
  Taiwan: 'Taiwan',
  Moldova: 'Moldova',
  'Moldova, Republic of': 'Moldova',
  'United Kingdom': 'United Kingdom',
  'Great Britain': 'United Kingdom',
  Bahamas: 'Bahamas',
  'The Bahamas': 'Bahamas',
  Gambia: 'Gambia',
  'The Gambia': 'Gambia',
  Timor: 'Timor-Leste',
  'East Timor': 'Timor-Leste',
};

export const mapName = (name) => MAP_NAME[name] || name;

// Publications per year and type, for the timeline chart.
// Stack order, bottom to top, in the timeline chart.
export const TYPE_ORDER = ['preprint', 'article', 'conference', 'book'];
// Order of the legend, as on csauthors.net: book, proceedings, article, other.
export const LEGEND_ORDER = ['book', 'conference', 'article', 'preprint'];
export const TYPE_LABEL = {
  conference: 'Conference paper',
  article: 'Journal article',
  preprint: 'Preprint',
  book: 'Book',
};

export function timeline(papers) {
  const years = papers.map((p) => Number(p.year)).filter(Boolean);
  const first = Math.min(...years);
  const last = Math.max(...years);
  const rows = [];
  for (let y = first; y <= last; y++) {
    const counts = Object.fromEntries(TYPE_ORDER.map((t) => [t, 0]));
    for (const p of papers) if (Number(p.year) === y && p.type in counts) counts[p.type]++;
    rows.push({ year: y, counts, total: Object.values(counts).reduce((a, b) => a + b, 0) });
  }
  return rows;
}
