/* Client website work, rendered in the #websites section on the home page.
   Screenshots live in src/assets/<id>/. */

export interface WebsiteProject {
  id: string;
  name: string;
  domain: string;
  href: string;
  icon: string;
  desc: string;
  shot: string;
  shotAlt: string;
  points: string[];
  meta: string;
}

export const websites: WebsiteProject[] = [
  {
    id: 'lightningauto',
    name: 'Lightning Auto Plus',
    domain: 'lightningautoplus.com',
    href: 'https://lightningautoplus.com',
    icon: 'lightningauto/icon.png',
    desc:
      'A bilingual one-page site for an independent auto-repair shop in Orland Park, Illinois. The shop had no website before this one, so the page is built to get a visitor to call the shop.',
    shot: 'lightningauto/hero.png',
    shotAlt: 'The Lightning Auto Plus home page',
    points: [
      'Full English and Arabic support, with the whole layout mirrored for right-to-left reading.',
      'A live open/closed indicator computed from the shop hours, and a call button that stays on screen.',
      'A contact form that sends to the owner\'s inbox from a Cloudflare Worker, without a third-party form service.',
      'Built phone-first for an older audience: large type, a clear hierarchy, and a call button on arrival.',
    ],
    meta: 'Designed and built solo, 2026. HTML, CSS, vanilla JavaScript, Cloudflare Workers. Live at lightningautoplus.com.',
  },
];
