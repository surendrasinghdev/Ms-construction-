import { IMG } from "./site";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  image: string[];
  author: string;
  html: string;
};

export const posts: Post[] = [
  {
    slug: "house-construction-cost-noida-2026",
    title: "House construction cost in Noida (2026): a practical breakdown",
    excerpt:
      "Grey structure vs turnkey, what really moves the per-sq-ft rate, and how to plan payments so the money doesn't run out at the finishing stage.",
    category: "Cost & Planning",
    date: "2026-11-28",
    readTime: "7 min read",
    image: IMG.house4,
    author: "Madhav Singh",
    html: `
<p>"Bhaiya, per square foot kitna lagega?" — it's the first question on almost every site visit. The honest answer is: it depends on what you're building and what you're putting inside it. Here's how we break it down for clients in Noida and Greater Noida.</p>
<h2>Grey structure vs turnkey</h2>
<p><strong>Grey structure</strong> means foundation, RCC frame, slabs, brickwork, plaster, and the concealed electrical and plumbing lines. <strong>Turnkey</strong> adds flooring, bathrooms, kitchen, doors and windows, paint and fittings — everything until you can move in.</p>
<table>
<tr><th>Scope</th><th>Indicative rate (2026)</th></tr>
<tr><td>Labour only (owner buys material)</td><td>₹320 – ₹450 / sq ft</td></tr>
<tr><td>Grey structure (material + labour)</td><td>₹1,450 – ₹1,750 / sq ft</td></tr>
<tr><td>Turnkey – standard finish</td><td>₹2,300 – ₹2,700 / sq ft</td></tr>
<tr><td>Turnkey – premium finish</td><td>₹2,800 – ₹3,200+ / sq ft</td></tr>
</table>
<p>These are indicative numbers for a typical stilt + 3/4 floor house on a 100–250 sq yd plot. Your actual quote depends on drawings and specifications.</p>
<h2>What really moves the rate</h2>
<ul>
<li><strong>Steel and cement prices</strong> — together they're 30–35% of the grey structure cost, and both move month to month.</li>
<li><strong>Basement</strong> — adds excavation, retaining walls and waterproofing. Budget an extra 20–30% for that floor.</li>
<li><strong>Floor heights and cantilevers</strong> — more concrete and more shuttering time.</li>
<li><strong>Finishing choices</strong> — the same house can vary by ₹15–20 lakh just on tiles, fittings and woodwork.</li>
</ul>
<h2>Plan payments by stage</h2>
<p>Link payments to work that you can see: foundation complete, each slab cast, brickwork complete, plaster complete, and so on. It protects you, and it keeps the contractor focused on finishing each stage.</p>
<p>Keep at least 10% of the total budget as a buffer. The most common problem we see isn't a bad structure — it's a family that ran out of money when the finishing started.</p>
<h2>Get a proper BOQ</h2>
<p>A one-line per-sq-ft quote is a starting point, not a contract. Ask for a Bill of Quantities with brands and specifications written down. If you'd like us to prepare one for your plot, <a href="/contact/" style="color:#c94a12;font-weight:600">send us your drawings</a>.</p>`,
  },
  {
    slug: "rcc-slab-curing-guide",
    title: "Slab curing: why the first 14 days decide the next 40 years",
    excerpt:
      "Concrete doesn't dry, it cures. A simple guide for owners on ponding, de-shuttering time and what to check on site after a pour.",
    category: "Site Knowledge",
    date: "2026-10-15",
    readTime: "5 min read",
    image: IMG.site,
    author: "Madhav Singh",
    html: `
<p>Concrete gains strength through a chemical reaction with water called hydration. If the slab loses water too early — in Noida's May heat it can happen within hours — the surface cracks and the concrete never reaches its design strength.</p>
<h2>How we cure a slab</h2>
<ul>
<li>Light water spray the same evening once the surface has set.</li>
<li>Ponding: small bunds of cement mortar on the slab, filled with 2–3 inches of water, for at least 7 days (14 in summer).</li>
<li>Columns and beams are wrapped in wet hessian (gunny) cloth and kept wet.</li>
</ul>
<h2>When can the shuttering come out?</h2>
<p>As a general guide for ordinary Portland cement: column and beam sides after 24–48 hours, slab props after 14 days and beam props after 21 days. Your structural engineer has the final word — never let anyone rush de-shuttering to save on shuttering rent.</p>
<h2>What owners can check</h2>
<ul>
<li>Is there water on the slab every morning?</li>
<li>Are hairline cracks appearing? Tell the engineer early.</li>
<li>Are props being removed before the agreed day?</li>
</ul>
<p>Curing costs almost nothing. Skipping it costs a lot.</p>`,
  },
  {
    slug: "labour-contractor-vs-daily-wage",
    title: "Labour contractor or daily-wage workers: what works for your site?",
    excerpt:
      "Hiring workers directly looks cheaper on paper. Here's what changes when you factor in attendance, productivity and supervision.",
    category: "Manpower",
    date: "2026-09-02",
    readTime: "4 min read",
    image: IMG.workers,
    author: "Dinesh",
    html: `
<p>On every new site the owner asks: why not just hire labour from the chowk at daily rates? It can work for very small jobs. For anything longer than a few weeks, here's what we've seen.</p>
<h2>The hidden costs of direct hiring</h2>
<ul>
<li><strong>Attendance</strong> — you pay for 10 people, 7 turn up.</li>
<li><strong>Skill mismatch</strong> — a helper calling himself a mistri is a common story.</li>
<li><strong>Supervision</strong> — someone has to plan their day; usually that's you.</li>
<li><strong>Compliance</strong> — larger sites need ID records, safety gear and proper wage registers.</li>
</ul>
<h2>What a manpower contractor adds</h2>
<p>A team leader (mukadam) who knows each worker, replacement when someone is absent, one weekly bill, and the responsibility for wages and stay. You talk to one person, not thirty.</p>
<h2>When direct hiring is fine</h2>
<p>A one-day loading job, a small repair, or a short task where you're on site the whole time. For everything else, a reliable contractor usually costs less by the end of the job.</p>`,
  },
  {
    slug: "cpvc-upvc-ppr-pipes",
    title: "CPVC, UPVC or PPR: choosing the right pipes for your home",
    excerpt:
      "Which pipe for hot water, which for the terrace, and which for drainage — explained without the jargon.",
    category: "Plumbing",
    date: "2026-07-21",
    readTime: "5 min read",
    image: IMG.pipes,
    author: "Dinesh",
    html: `
<p>Pipes are hidden inside walls for 20–30 years. Choosing the right one costs a few thousand rupees more; choosing the wrong one means breaking tiles later.</p>
<h2>Quick guide</h2>
<table>
<tr><th>Pipe</th><th>Best for</th><th>Avoid for</th></tr>
<tr><td>CPVC</td><td>Hot & cold water inside the house, geyser lines</td><td>Direct sunlight without protection</td></tr>
<tr><td>UPVC</td><td>Cold water, outdoor and terrace lines</td><td>Hot water</td></tr>
<tr><td>PPR</td><td>Hot water, high-pressure lines (heat-fused joints)</td><td>Jobs without a trained PPR fitter</td></tr>
<tr><td>SWR</td><td>Soil, waste and rainwater drainage</td><td>Pressure water supply</td></tr>
</table>
<h2>Our usual recommendation</h2>
<p>CPVC for all internal supply lines, UPVC for the terrace and tank connections, SWR for drainage. Buy from a known brand and use the same brand's solvent cement.</p>
<h2>Test before you tile</h2>
<p>Whatever pipe you choose, insist on a pressure test before plastering or tiling, and take photos of the concealed lines. It takes an hour and saves years of headaches.</p>`,
  },
  {
    slug: "pre-monsoon-waterproofing-checklist",
    title: "Pre-monsoon waterproofing checklist for NCR homes",
    excerpt:
      "Ten things to check on your roof, bathrooms and walls before the first heavy rain in June.",
    category: "Maintenance",
    date: "2026-05-10",
    readTime: "4 min read",
    image: IMG.house3,
    author: "Madhav Singh",
    html: `
<p>Seepage in July is almost always a problem that was visible in April. Walk around your house with this list in May.</p>
<h2>Roof & terrace</h2>
<ul>
<li>Cracks in the roof screed or old waterproofing layer</li>
<li>Blocked rainwater outlets and khurras</li>
<li>Gaps around pipes, tank stands and dish-antenna bolts</li>
<li>Parapet top — water often enters through hairline cracks here</li>
</ul>
<h2>Bathrooms</h2>
<ul>
<li>Missing or cracked grout between floor tiles</li>
<li>Damp patches on the wall behind the bathroom</li>
<li>Slow floor drains (often a sign of a broken slope)</li>
</ul>
<h2>External walls</h2>
<ul>
<li>Cracks near window frames and sunshades</li>
<li>Peeling exterior paint, especially on the west wall</li>
<li>Gaps where AC pipes enter the wall</li>
</ul>
<p>Most of these are small fixes if done in time. Need an inspection? <a href="/contact/" style="color:#c94a12;font-weight:600">Book a site visit</a> — we check and give a written report.</p>`,
  },
];

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
