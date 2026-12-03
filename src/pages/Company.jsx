import { useEffect, useRef, useState } from 'react';
import BrandMark from '../components/BrandMark.jsx';
import PageHero from '../components/PageHero.jsx';
import NextCard from '../components/NextCard.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { EMAIL, IMG, MAILTO } from '../data/site.js';
import portrait from '../assets/jeetendrasingh-saluja.png';
import './Company.css';

const TIMELINE = [
  ['1992', 'Where it began', 'Late Sardar Jaswant Singh Ji Saluja takes the first step into the warehousing business on approximately two acres of land outside the octroi limits of Pune.'],
  ['2008', 'Doors open on the Nagar Highway', 'Multiple engineered, sturdier structures aimed at assembly units and storage, considering accessibility to Bajaj.'],
  ['2014', 'The campus grows', 'Second campus in Shendra starts taking shape along with the established Skoda plant.'],
  ['2019', 'Built for heavier loads', 'Dock upgrades, a larger truck apron and CCTV, with dock levellers, driver amenities, rainwater systems and upgradation to modular structures to accommodate newer 3PL companies.'],
  ['2023', 'New-generation campus', 'Planning for a state-of-the-art campus at Murmi begins with consultation from industry leaders. A future-ready 3,00,000 square feet facility to serve the industry giants.'],
  ['2026', 'Planning the next phase', `Connection to the 3 main MIDCs: Bidkin, Waluj and Shendra. The new chapter of Saluja Warehousing transitioning to SWCPL begins this March 2027. BTS options available; to book, send your enquiries to ${EMAIL}.`],
];

const STORY = [
  'The journey of Saluja Warehousing began in 1992, with my father, Late Sardar Jaswant Singh Ji Saluja.',
  'After retiring from the Indian Air Force, he settled in Pune and continued working two shifts to support his professional commitments, travelling to Mumbai for work every day. Despite his demanding schedule, he had the vision and ambition to build something of his own.',
  'During this period, he began identifying opportunities in land parcels on the outskirts of Pune. He eventually identified approximately two acres of land outside the octroi limits of Pune, recognising the potential of the location and the emerging need for organised warehousing infrastructure.',
  'With his personal savings, business acumen and remarkable ability to take calculated risks, he took the first step into the warehousing business.',
  'What began as a modest venture built on two acres of land in 1992 gradually became the foundation of what Saluja Warehousing is today.',
  'His foresight, determination and entrepreneurial spirit laid the foundation for a business that we have continued to nurture, expand and build upon over the decades.',
];

const GROWTH = [
  'I am a second generation entrepreneur and leader. I took charge of the business in 2008 with 50,000 square feet and scaled up to almost 5,00,000 square feet, with projections up to 10,00,000 square feet in the next 5 years.',
  'Since its inception in 1992, Saluja Warehousing has witnessed and adapted to a remarkable transformation in India’s logistics and supply chain industry.',
  'What began as a relatively traditional warehousing business has evolved into a sophisticated sector driven by changing consumption patterns, organised retail, manufacturing growth and, most significantly, the e-commerce boom.',
  'Over the last two decades, the evolution has been extraordinary. India’s road infrastructure has expanded significantly, connectivity between manufacturing hubs and consumption centres has improved, and supply chains have become faster, more integrated and increasingly technology-driven. The emergence of e-commerce has further transformed the industry, bringing last-mile delivery, fulfilment centres and distributed warehousing networks to the forefront.',
  'Warehouses themselves have changed fundamentally. They are no longer merely spaces for storing goods. They have become critical infrastructure supporting inventory management, distribution, fulfilment and time-sensitive supply chain operations.',
  'Storage solutions have become more sophisticated, space utilisation has improved, operational efficiencies have increased, and expectations around building specifications, fire safety, statutory compliances and sustainability have risen substantially.',
  'Through all these changes, Saluja Warehousing has made a conscious effort to evolve with the industry.',
  'While the first generation established the business on the foundations of integrity, commitment, prudent risk-taking and long-term relationships, the second generation has focused on modernising the business, upgrading infrastructure, understanding evolving customer requirements and aligning operations with contemporary industry standards.',
  'Our philosophy has remained simple: preserve the values that built the business, while continuously evolving the way we do business.',
  'From traditional warehousing to modern logistics infrastructure, our journey reflects not just the growth of an enterprise, but also the transformation of an entire industry.',
];

const GOALS = [
  'My focus for the coming years is not just to grow the size of our warehousing portfolio, but to continuously improve the value we bring to our customers.',
  'I make it a point to interact with people across the logistics and supply chain industry, many of whom have been in this business much longer than I have. I see these interactions as an opportunity to learn, understand changing industry dynamics and identify ways in which we can improve what we offer. I strongly believe that there is always something new to learn, irrespective of how long one has been in business.',
  'At Saluja Warehousing, I want to build infrastructure that goes beyond providing storage space. Our facilities should actively support our clients in achieving their operational and business objectives. When a customer chooses to operate from one of our warehouses, our infrastructure should help them improve efficiency, optimise costs, streamline distribution and scale their operations with confidence.',
  'Another important focus area is identifying and reducing operational bottlenecks. This includes improving campus planning, vehicle movement, loading and unloading efficiencies, traffic management, safety and the overall movement of goods within our facilities. Sometimes, relatively small improvements in infrastructure planning can translate into significant operational efficiencies for customers.',
  'Looking further ahead, I would like to bring greater innovation into the way we approach warehouse planning and development. I believe there is considerable scope to rethink conventional warehouse layouts, optimise land utilisation, integrate operational requirements at the design stage and use technology and data to make better infrastructure decisions.',
  'Ultimately, my ambition is to build Saluja Warehousing into a professionally managed, forward-looking warehousing and logistics infrastructure business that combines the trust and values on which the company was founded with the innovation, efficiency and customer-centric thinking that the next generation of the industry demands.',
];

const TEAM = [
  ['Vijay Raind', 'Operations · Senior Site Incharge'],
  ['Navnath', 'Accounts'],
  ['Mr. Bhusare', 'Liaisoning'],
];

const PRINCIPLES = [
  ['Answer the phone.', 'A named person for every client, reachable on the day — not a ticket queue.'],
  ['Keep the yard moving.', 'Gate, dock and yard run so your trucks are in and out on schedule.'],
  ['Sign for the long term.', 'Most relationships here run for years; terms are built for that.'],
  ['Deliver every time.', 'We promise reliable, dependable service from the first handover to the last mile, every time.'],
];

const SUSTAINABILITY = [
  ['LED high-bay lighting', 'Installed', 100, 'var(--blue)'],
  ['Rainwater harvesting', 'Installed', 100, 'var(--blue)'],
  ['Rooftop solar', 'Provisioned', 50, 'var(--orange)'],
  ['EV-ready truck bays', 'Scoping', 15, 'var(--orange)'],
];

export default function Company() {
  usePageMeta(
    'Company — Proprietor-run warehousing since 1995 | Saluja Warehousing',
    'Saluja Warehousing was started by Late Sardar Jaswant Singh Ji Saluja and has been led since 2008 by his son, Jeetendrasingh Saluja. Reliable spaces. Lasting partnerships.'
  );
  const [active, setActive] = useState(0);
  const [principle, setPrinciple] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const mid = window.innerHeight * 0.55;
        let a = 0;
        itemRefs.current.forEach((el, i) => {
          if (el && el.getBoundingClientRect().top < mid) a = i;
        });
        setActive(a);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <PageHero
        variant="split"
        id="c-h"
        image={IMG('1541888946425-d81bb19240f5', 2400)}
        alt="Aerial view of an industrial site with a team on the ground"
        crumb="Company"
        badge="Proprietorship · Second generation"
        facts={[['1995', 'Operating since'], ['2008', 'Second generation'], ['10×', 'Growth since 2008']]}
        title={<>Reliable spaces. Lasting <span className="em">partnerships</span>.</>}
        text="Started by Late Sardar Jaswant Singh Ji Saluja, and led since 2008 by his son, Jeetendrasingh Saluja."
      />

      <section className="section" aria-labelledby="origin-h">
        <div className="container split">
          <div className="stack stack--sm origin-head">
            <span className="eyebrow">How it started</span>
            <h2 id="origin-h" className="h2">The journey of <span className="em">Saluja</span> Warehousing.</h2>
          </div>
          <div className="stack origin-copy">
            {STORY.map((t, i) => <p key={i} className={i === 0 ? 'lead' : undefined}>{t}</p>)}
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="story-h">
        <div className="container split story">
          <div className="story-side">
            <div className="story-sticky">
              <span className="eyebrow">Our story</span>
              <h2 id="story-h" className="story-year">{TIMELINE[active][0]}</h2>
              <div className="story-progress">
                <div style={{ width: `${((active + 1) / TIMELINE.length) * 100}%` }} />
              </div>
            </div>
          </div>
          <div>
            <ol className="timeline">
              {TIMELINE.map(([y, title, body], i) => (
                <li
                  key={y}
                  ref={(el) => (itemRefs.current[i] = el)}
                  className={`timeline-item${i === active ? ' is-active' : ''}${i > active ? ' is-ahead' : ''}`}
                >
                  <span className="timeline-year">{y}</span>
                  <span className="timeline-title">{title}</span>
                  <span className="timeline-body">{body}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="grow-h">
        <div className="container split">
          <div className="stack stack--sm origin-head">
            <span className="eyebrow">How we have grown</span>
            <h2 id="grow-h" className="h2">Growing with an <span className="em">evolving</span> industry.</h2>
          </div>
          <div className="stack origin-copy">
            {GROWTH.map((t, i) => <p key={i} className={i === 0 ? 'lead' : undefined}>{t}</p>)}
          </div>
        </div>
      </section>

      <section className="band band--dark" aria-labelledby="lead-h">
        <div className="container split">
          <div className="lead-media">
            <img src={portrait} alt="Jeetendrasingh Saluja, Proprietor of Saluja Warehousing" loading="lazy" width="800" height="800" />
            <div className="lead-monogram"><BrandMark tone="light" className="lead-monogram-mark" /><span className="lead-monogram-kicker">Since</span><span>1995</span></div>
          </div>
          <div className="stack">
            <span className="eyebrow">Leadership</span>
            <h2 id="lead-h" className="h2">The name on the gate <span className="em">signs</span> the lease.</h2>
            <p className="lead">
              Clients deal directly with the owner, Jeetendrasingh Saluja, who is also the first contact for every new client.
              Decisions on space, fit-out and terms happen in one conversation.
            </p>
            <p className="lead-bio">
              Jeetendra Singh Saluja is the managing director of Saluja Warehousing, the family business started by his father in 1995,
              and he took charge after his father’s passing in 2008. Over more than 18 years of leadership, he shifted the business from
              traditional structures to more modern, engineered and compliant campuses focused on client safety and reliability. A commerce
              graduate from Symbiosis, he completed the PGPFMB at S. P. Jain Institute of Management and Research, and earned a
              certification in Construction Project Management from Columbia Engineering, bringing structured, professional practices into
              the family legacy.
            </p>
            <blockquote className="lead-quote">
              “Thank you for your trust. We are ready to deliver a safe, compliant space that fits your specifications.”
            </blockquote>
            <div className="lead-person">
              <span>Jeetendrasingh Jaswantsingh Saluja</span>
              <span>Owner · Second-generation leader</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="goal-h">
        <div className="container split">
          <div className="stack origin-head">
            <span className="eyebrow">Looking ahead</span>
            <h2 id="goal-h" className="h2">Our goals for the next <span className="em">few years</span>.</h2>
            <blockquote className="goal-quote">
              “For me, growth is not just about building more warehouses. It is about building better warehouses that make our
              customers’ businesses work better.”
              <cite>Jeetendrasingh Saluja</cite>
            </blockquote>
          </div>
          <div className="stack origin-copy">
            {GOALS.map((t, i) => <p key={i} className={i === 0 ? 'lead' : undefined}>{t}</p>)}
          </div>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="team-h">
        <div className="container">
          <div className="stack stack--sm block-head">
            <span className="eyebrow">The team</span>
            <h2 id="team-h" className="h2">People you will <span className="em">meet</span>.</h2>
          </div>
          <ul className="team-list">
            {TEAM.map(([name, role]) => (
              <li key={name}>
                <span className="team-name">{name}</span>
                <span className="team-role">{role}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--flush-top" aria-labelledby="pr-h">
        <div className="container">
          <div className="stack stack--sm block-head">
            <span className="eyebrow">How we work</span>
            <h2 id="pr-h" className="h2">Four <span className="em">promises</span>.</h2>
          </div>
          <ol className="promises">
            {PRINCIPLES.map(([t, b], i) => (
              <li key={t} className={i === principle ? 'is-active' : ''} onMouseEnter={() => setPrinciple(i)}>
                <span className="promise-n">0{i + 1}</span>
                <span className="promise-t">{t}</span>
                <span className="promise-b">{b}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section--flush-top" aria-labelledby="sus-h">
        <div className="band">
          <div className="container split">
            <div className="stack">
              <span className="eyebrow">Sustainability</span>
              <h2 id="sus-h" className="h2">Lighter on the <span className="em">land</span>.</h2>
              <p className="lead">Large roofs and big yards are an opportunity. Here's where the campus stands today.</p>
            </div>
            <ul className="sus-list">
              {SUSTAINABILITY.map(([t, s, w, c]) => (
                <li key={t}>
                  <span className="sus-head">
                    <span>{t}</span>
                    <span style={{ color: c }}>{s}</span>
                  </span>
                  <span className="bar"><span style={{ width: `${w}%`, background: c }} /></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="job-h">
        <div className="container split">
          <div className="stack stack--sm">
            <span className="eyebrow">Careers</span>
            <h2 id="job-h" className="h2">We are <span className="em">hiring</span>.</h2>
          </div>
          <div className="stack">
            <p className="lead">
              Want to build your career with Saluja Warehousing? Send us your CV by email and we will get in touch.
            </p>
            <a href={`${MAILTO}?subject=${encodeURIComponent('Job application')}`} className="btn btn--outline">Email your CV to {EMAIL} <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <div className="company-gap" />
      <NextCard
        to="/contact"
        kicker="Work with us"
        image={IMG('1592838064575-70ed626d3a0e', 2000)}
        title={<>Check <span className="em">availability</span></>}
      />
    </>
  );
}
