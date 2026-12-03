import { Link } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta.js';
import { POSTS } from '../data/blog.js';
import { DIRECTIONS, STAFF_PORTAL } from '../data/site.js';
import './Blog.css';
import './Sitemap.css';

// Section links point at each section's heading id on its page
const GROUPS = [
  {
    title: 'Home',
    to: '/',
    text: 'The campus at a glance: key numbers, clients and industries.',
    links: [
      ['About Saluja', '/#intro-h'],
      ['Clients', '/#cl-h'],
      ['Specifications', '/#spec-h'],
      ['Location & connectivity', '/#loc-h'],
      ['Industries', '/#ind-h'],
    ],
  },
  {
    title: 'Facility',
    to: '/facility',
    text: 'Waluj Campus specifications, amenities and lease terms.',
    links: [
      ['Walk the floor', '/facility#walk-h'],
      ['The numbers', '/facility#num-h'],
      ['Safety, amenities & lease terms', '/facility#onsite-h'],
      ['Documents', '/facility#doc-h'],
    ],
  },
  {
    title: 'Location',
    to: '/location',
    text: 'Interactive map, drive times and the region around Waluj.',
    links: [
      ['What’s around you', '/location#map-h'],
      ['Drive times', '/location#t-h'],
      ['Why here', '/location#eco-h'],
    ],
  },
  {
    title: 'Company',
    to: '/company',
    text: 'Our story, leadership, team and the way we work.',
    links: [
      ['How it started', '/company#origin-h'],
      ['Milestones', '/company#story-h'],
      ['How we have grown', '/company#grow-h'],
      ['Leadership', '/company#lead-h'],
      ['Looking ahead', '/company#goal-h'],
      ['The team', '/company#team-h'],
      ['Our promises', '/company#pr-h'],
      ['Sustainability', '/company#sus-h'],
      ['Careers', '/company#job-h'],
    ],
  },
  {
    title: 'Blog',
    to: '/blog',
    text: 'Practical articles on warehousing and logistics.',
    links: POSTS.map((p) => [p.title, `/blog/${p.slug}`]),
  },
  {
    title: 'Contact',
    to: '/contact',
    text: 'Check availability and send us your brief.',
    links: [
      ['Check availability', '/contact'],
      ['Get directions ↗', DIRECTIONS, true],
      ['Staff portal ↗', STAFF_PORTAL, true],
    ],
  },
];

export default function Sitemap() {
  usePageMeta(
    'Sitemap | Saluja Warehousing',
    'Every page on the Saluja Warehousing website: facility, location, company, blog and contact.'
  );

  return (
    <>
      <section className="blog-head" aria-labelledby="sm-h">
        <div className="container blog-head-inner">
          <nav className="blog-crumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Sitemap</span>
          </nav>
          <h1 id="sm-h" className="blog-title">Every page, <span className="em">one</span> place.</h1>
          <p className="lead">Find your way around the Saluja Warehousing website.</p>
        </div>
      </section>

      <section className="section section--flush-top" aria-label="All pages">
        <div className="container sitemap-grid">
          {GROUPS.map((g) => (
            <div key={g.to} className="sitemap-group">
              <Link to={g.to} className="sitemap-title">{g.title} <span aria-hidden="true">→</span></Link>
              <p className="sitemap-text">{g.text}</p>
              <ul className="sitemap-links">
                {g.links.map(([label, href, external]) => (
                  <li key={href}>
                    {external ? (
                      <a href={href} target="_blank" rel="noreferrer">{label}</a>
                    ) : (
                      <Link to={href}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
