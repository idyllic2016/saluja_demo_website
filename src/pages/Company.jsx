import { useEffect, useRef, useState } from 'react';
import BrandMark from '../components/BrandMark.jsx';
import PageHero from '../components/PageHero.jsx';
import NextCard from '../components/NextCard.jsx';
import usePageMeta from '../hooks/usePageMeta.js';
import { EMAIL, IMG } from '../data/site.js';
import portrait from '../assets/jeetendrasingh-saluja.png';
import './Company.css';

const TIMELINE = [
  ['1995', 'Where it began', 'Late Sardar Jaswant Singh Ji Saluja, retired from the Indian Air Force, puts his savings into two acres of land and starts in warehousing.'],
  ['2008', 'Engineered for industry', 'The second generation takes charge. Engineered, sturdier structures for assembly units and storage, with easy access to Bajaj.'],
  ['2014', 'A second campus at Shendra', 'A new campus takes shape at Shendra, alongside the established Skoda plant.'],
  ['2019', 'Built for 3PL', 'Dock levellers, a larger truck apron, CCTV, driver amenities and rainwater systems, with modular structures upgraded for newer 3PL companies.'],
  ['2023', 'Planning Murmi', 'Planning begins for a state-of-the-art campus at Murmi, with input from industry leaders: a future-ready 3,00,000 sq ft facility.'],
  ['2026', 'Three MIDCs connected', 'Campuses connected to the three main MIDCs: Bidkin, Waluj and Shendra. Built-to-suit options open for booking.'],
  ['2027', 'The next chapter', `From March 2027, Saluja Warehousing begins its transition to SWCPL. To book built-to-suit space, write to ${EMAIL}.`],
];

const GOALS = [
  ['Remove bottlenecks', 'Better campus planning, vehicle movement, loading and unloading, traffic management and safety. Small infrastructure changes often make a big difference to a client’s operation.'],
  ['Plan smarter', 'Rethinking conventional layouts, making better use of land, building operational needs in at the design stage, and using data to make infrastructure decisions.'],
  ['Keep learning', 'Regular conversations with people across logistics and supply chain, many with longer careers in the business, to understand where the industry is going.'],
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
  ['Deliver every time.', 'Reliable, dependable service from the first handover to the last mile.'],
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
    'Saluja Warehousing was started in 1995 by Late Sardar Jaswant Singh Ji Saluja and has been led since 2008 by his son, Jeetendrasingh Saluja. Reliable spaces. Lasting partnerships.'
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
        facts={[['1995', 'Founded'], ['2008', 'Second generation'], ['10×', 'Growth since 2008']]}
        title={<>Reliable spaces. Lasting <span className="em">partnerships</span>.</>}
        text="Started by Late Sardar Jaswant Singh Ji Saluja in 1995, and led since 2008 by his son, Jeetendrasingh Saluja."
      />

      <section className="section" aria-labelledby="origin-h">
        <div className="container split">
          <div className="stack stack--sm">
            <span className="eyebrow">How it started</span>
            <h2 id="origin-h" className="h2">Two acres and a <span className="em">calculated</span> risk.</h2>
          </div>
          <div className="stack origin-copy">
            <p className="lead">
              After retiring from the Indian Air Force, Sardar Jaswant Singh Ji Saluja settled in Pune and worked two shifts,
              travelling to Mumbai every day. He still found time to look for something of his own. He spotted about two acres
              outside Pune’s octroi limits, saw the coming need for organised warehousing, and invested his own savings in it.
            </p>
            <p>
              His son, Jeetendrasingh Saluja, took charge in 2008 with 50,000 sq ft. The business has since grown to almost
              5,00,000 sq ft, with plans to reach 10,00,000 sq ft in the next five years.
            </p>
            <p>
              The first generation built the business on integrity, commitment, prudent risk-taking and long-term
              relationships. The second generation has modernised it: engineered, compliant campuses with proper fire systems,
              drainage and clear specifications. Our philosophy is simple: keep the values that built the business, and keep
              improving how we run it.
            </p>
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
              He took charge of the business his father started after his father’s passing in 2008. Over more than 18 years he has moved it
              from traditional structures to modern, engineered and compliant campuses focused on client safety and reliability.
              A commerce graduate from Symbiosis, he completed the PGPFMB at S. P. Jain Institute of Management and Research and
              holds a certification in Construction Project Management from Columbia Engineering.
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
          <div className="stack">
            <span className="eyebrow">Looking ahead</span>
            <h2 id="goal-h" className="h2">Not more warehouses. <span className="em">Better</span> ones.</h2>
            <p className="lead">
              Our facilities should do more than store goods. They should help clients work more efficiently, control costs,
              streamline distribution and grow with confidence. The aim is a professionally managed, forward-looking warehousing
              business that keeps the values it was founded on.
            </p>
            <blockquote className="goal-quote">
              “For me, growth is not just about building more warehouses. It is about building better warehouses that make our
              customers’ businesses work better.”
              <cite>Jeetendrasingh Saluja</cite>
            </blockquote>
          </div>
          <ul className="goal-list">
            {GOALS.map(([t, b], i) => (
              <li key={t}>
                <span className="promise-n">0{i + 1}</span>
                <span className="goal-t">{t}</span>
                <span className="goal-b">{b}</span>
              </li>
            ))}
          </ul>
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
