import Image from 'next/image';
import Footer from '../../components/Footer';
import InteriorPageFade from '../../components/InteriorPageFade';
import Reveal from '../../components/Reveal';
import ReelPlayer, { WatchReelLink } from './ReelPlayer';
import './house-hunt-tracker.css';

const APP_URL = 'https://house-hunt-tracker-pi.vercel.app';
const ASSETS = '/projects/house-hunt-tracker';

const TITLE = 'House Hunt Tracker - Ted Solomon';
const DESCRIPTION =
  'House hunting with family means links from everyone and a list from no one. This is the list: every house once, where it stands, and what everybody thinks of it.';
const SHARE_IMAGE = {
  url: `${ASSETS}/og.jpg`,
  width: 1200,
  height: 630,
  alt: "Listings and messages piled up beside the words: Nobody's keeping track.",
};

export const metadata = {
  metadataBase: new URL('https://tedsolomon-com.vercel.app'),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    type: 'website',
    url: ASSETS,
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
};

const SCREENS = [
  {
    line: 'Paste a link. The same house from two sites becomes one card.',
    src: `${ASSETS}/screen-list.jpg`,
    alt: 'The house list on a phone. A card for 208 Orchard St shows an illustrated house, $489,000, 4 beds, Matches 4 of 4, and its two statuses: Want to see, and Listing: Active.',
  },
  {
    line: 'Statuses, visits and comments stay with the house, not in the group chat.',
    src: `${ASSETS}/screen-house.jpg`,
    alt: 'One house on a phone. 14 Juniper Ln, $425,000, marked Visit scheduled and Listing: Active, with a private showing on Saturday, January 2 and 3 comments.',
  },
  {
    line: 'Agree on a wish list. Every house gets a score.',
    src: `${ASSETS}/screen-wish-list.jpg`,
    alt: 'The wish list on a phone: 3 bedrooms, big yard, gas stove and 2 bathrooms. Most check themselves from the listing; people check the gas stove.',
  },
];

const STACK = ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'Vercel'];

function SignIn() {
  return (
    <a className="hht-btn hht-btn-ghost" href={APP_URL} target="_blank" rel="noopener noreferrer">
      Sign in<span className="hht-sr"> (opens in a new tab)</span>
    </a>
  );
}

export default function HouseHuntTracker() {
  return (
    <div className="hht">
      {/* The fade and reveals start hidden, so show everything without JavaScript. */}
      <noscript>
        <style>{'.hht [style*="opacity:0"] { opacity: 1 !important; transform: none !important; }'}</style>
      </noscript>

      <InteriorPageFade>
        <main>
          <header className="page-hero">
            <p className="page-hero-tag">Web App</p>
            <h1>House Hunt Tracker</h1>
            <p className="hht-intro">{DESCRIPTION}</p>
            <div className="hht-cta">
              <WatchReelLink className="hht-btn hht-btn-chrome">Watch the reel (45 sec)</WatchReelLink>
              <SignIn />
            </div>
            <p className="hht-under">Already joined? Sign in with your email. You don&apos;t need your invite again.</p>
          </header>

          <section className="project-full" id="reel" aria-labelledby="reel-h">
            <h2 className="section-label" id="reel-h">The reel</h2>
            <div>
              <Reveal>
                <ReelPlayer />
              </Reveal>
              <Reveal>
                <p className="hht-desc">
                  A family&apos;s phones fill up with listings, and the same house turns up twice. Then it all
                  moves into one list. Paste a link and the details fill in; a second link for the same house
                  joins the first card. The family sets statuses, plans a visit, checks houses against their
                  wish list and talks it over, until the buyer, Grandma and the agent are all looking at the
                  same page. Everyone and every house in it is made up.
                </p>
              </Reveal>
            </div>
          </section>

          <section className="project-full" aria-labelledby="does-h">
            <h2 className="section-label" id="does-h">What it does</h2>
            <ul className="hht-screens">
              {SCREENS.map(({ line, src, alt }) => (
                <li key={src}>
                  <Reveal>
                    <p>{line}</p>
                    <div className="hht-phone">
                      <Image src={src} width={780} height={1688} sizes="(max-width: 700px) 272px, 300px" alt={alt} />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </section>

          <section className="project-full" aria-labelledby="built-h">
            <h2 className="section-label" id="built-h">How it was built</h2>
            <Reveal>
              <p className="hht-desc">
                I set the scope, chose the designs and tested it along the way. A small team of AI agents wrote
                the specs and the code, then tested and security-checked it. It runs entirely on free plans.
              </p>
              <ul className="hht-tags" aria-label="Built with">
                {STACK.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </Reveal>
          </section>

          <section className="project-full" aria-labelledby="in-h">
            <h2 className="section-label" id="in-h">Getting in</h2>
            <Reveal>
              <div className="hht-way">
                <p>
                  <strong>Already joined?</strong> All you need is the email you joined with.
                </p>
                <SignIn />
              </div>
              <div className="hht-way">
                <p>
                  The app is invite-only, because real families use it. <strong>New here?</strong> The reel is
                  the tour.
                </p>
              </div>
            </Reveal>
          </section>
        </main>
      </InteriorPageFade>
      <Footer />
    </div>
  );
}
