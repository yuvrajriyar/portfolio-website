import DeparturePreview from "./departure-preview";
import Link from "next/link";
import ContactForm from "./contact-form";
import { DispatchVisual, EstateFlowVisual, HousingRegressionVisual, NBAVisual, PrismVisual, ProTechVisual } from "./project-visuals";

const skills = [
  { mark: "SQL", name: "SQL", detail: "Queries & analysis" },
  { mark: "Py", name: "Python", detail: "Data & automation" },
  { mark: "R", name: "R", detail: "Statistics & modelling" },
  { mark: "BI", name: "Power BI", detail: "Business intelligence" },
  { mark: "XL", name: "Excel", detail: "Financial analysis" },
  { mark: "Rx", name: "React", detail: "Analytical products" },
  { mark: "DB", name: "PostgreSQL", detail: "Relational data" },
  { mark: "Sb", name: "Supabase", detail: "Data & storage" },
  { mark: "Git", name: "Git & GitHub", detail: "Version control" },
  { mark: "Dx", name: "DAX & Power Query", detail: "BI models & transformation" },
  { mark: "Dk", name: "Docker", detail: "Reproducible environments" },
];

const skillGroups = [
  { label: "Working with data", items: "SQL, Python, and R are the core of my analytical work, supported by PostgreSQL, SQLite, and Excel when the problem calls for structured data, operational detail, or financial context." },
  { label: "Finding the answer", items: "I use regression, forecasting, time series, statistical testing, machine learning, and visual analysis to move from a broad question to a conclusion that can be explained and challenged." },
  { label: "Building the system", items: "EstateFlow puts these skills into practice: Python ingestion, layered PostgreSQL models, reusable analytical marts, reconciliation and fail-fast quality checks, supported by integration tests in CI." },
  { label: "Making it usable", items: "I build dashboards and applications with Power BI, DAX, Power Query, Streamlit, React and Supabase. Requirements gathering, KPI definitions and clear communication help turn the underlying analysis into something useful to its audience." },
  { label: "AI in the workflow", items: "I use generative AI to prototype and review code. On EstateFlow, I checked the results by reconciling row counts at each stage and independently recalculating the housing metrics." },
];

function ArrowUpRight() {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none"><path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.7" /></svg>;
}

export default function Home() {
  return (
    <main className="portfolio-home">
      <header className="site-header">
        <a className="classic-mark" href="#top" aria-label="Return to the top"><img src="/yr-badge.svg" width={64} height={64} alt="" aria-hidden="true" /></a>
        <nav aria-label="Primary navigation">
          <Link href="/projects">Projects</Link>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
        </nav>
        <a className="header-contact" href="#contact">Contact <ArrowUpRight /></a>
      </header>

      <section id="top" className="hero section-shell">
        <div className="hero-copy">
          <div className="availability"><span className="pulse" />California · Open to opportunities</div>
          <h1>I&apos;m Yuvraj Riyar.</h1>
          <p className="section-index">Data &amp; Business Analytics · Data Pipelines · Automation</p>
          <p className="hero-summary">I studied Statistics (Applied) at UC Davis and minored in Managerial Economics. I like sitting down with people, figuring out what decision they need to make, and building something that helps. At a trucking company, that meant finding which routes were profitable after fuel and other costs.</p>
          <p className="hero-summary">That’s what draws me to consulting. I build dashboards, data pipelines, and tools that take manual work off someone’s plate. I use AI to try ideas and write code faster, then check the results against the original records.</p>
          <div className="hero-actions">
            <Link className="primary-button" href="/projects">See my projects</Link>
            <a className="secondary-button" href="/Yuvraj-Riyar-Resume.pdf" target="_blank" rel="noreferrer">View résumé <ArrowUpRight /></a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <a className="linkedin-button" href="https://www.linkedin.com/in/yuvrajriyar" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight /></a>
            <a className="github-button" href="https://github.com/yuvrajriyar" target="_blank" rel="noreferrer">Personal GitHub <ArrowUpRight /></a>
            <a className="github-button" href="mailto:ysriyar30@gmail.com">Email me <ArrowUpRight /></a>
          </div>
        </div>

        <aside className="identity-panel" aria-label="Yuvraj Riyar profile">
          <div className="portrait-frame"><img src="/yuvraj-graduation-portrait.jpeg" alt="Yuvraj Riyar at his UC Davis graduation" /><div className="portrait-index">YUVRAJ S. RIYAR</div></div>
        </aside>
      </section>

      <section className="section-shell proof-strip" aria-label="Selected results">
        <Link href="/projects/estateflow"><strong>462,410</strong><span>Matched Zillow records</span><small>Explore EstateFlow <ArrowUpRight /></small></Link>
        <Link href="#freight-finance"><strong>Route margins</strong><span>Weekly Excel reviews guided which freight lanes to pursue.</span><small>See the experience <ArrowUpRight /></small></Link>
        <Link href="/projects/protech"><strong>UC Davis Football</strong><span>Athlete comparisons built with a six-person team.</span><small>Explore ProTech <ArrowUpRight /></small></Link>
      </section>

      <section id="work" className="section-shell section-block home-projects">
        <div className="section-heading">
          <p className="section-index">01 / Portfolio</p>
          <h2>Selected projects.</h2>
          <p>Explore the dashboards, code, and decisions behind each project.</p>
        </div>
        <div className="featured-project-grid">
          <article className="featured-project-card estateflow-card">
            <EstateFlowVisual />
            <div className="featured-project-copy"><p className="project-eyebrow">Featured · Housing analytics</p><h3>EstateFlow</h3><p>I matched 462,410 monthly home-value and rent records across 8,424 ZIP codes. The dashboard lets you compare a local market with its metro, state, and national trends.</p><div className="hero-project-links"><Link href="/projects/estateflow">View case study <ArrowUpRight /></Link><Link href="/projects/estateflow/dashboard">Try the live dashboard <ArrowUpRight /></Link><a href="https://github.com/yuvrajriyar/EstateFlow" target="_blank" rel="noreferrer">GitHub <ArrowUpRight /></a></div></div>
          </article>
          <article className="featured-project-card">
            <DeparturePreview />
            <div className="featured-project-copy"><p className="project-eyebrow">Work in progress · Travel optimisation</p><h3>ChronoRoute</h3><p>On my drives from Fresno to Tustin, I wondered how much time behind the wheel I could save by leaving later. I built a planner that weighs a shorter drive against an earlier arrival. Try it with illustrative times.</p><Link href="/projects/chronoroute">Try the departure comparison <ArrowUpRight /></Link></div>
          </article>
          <article className="featured-project-card">
            <ProTechVisual />
            <div className="featured-project-copy"><p className="project-eyebrow">UC Davis Football</p><h3>ProTech</h3><p>Our six-person team built player profiles for UC Davis Football. I built the radar charts coaches use to compare strength and force plate results, with checks for missing tests.</p><div className="hero-project-links"><Link href="/projects/protech">View case study <ArrowUpRight /></Link><a href="https://github.com/AggieSportsAnalytics/ProTech" target="_blank" rel="noreferrer">Team GitHub <ArrowUpRight /></a></div></div>
          </article>
          <article className="featured-project-card">
            <PrismVisual />
            <div className="featured-project-copy"><p className="project-eyebrow">Independent technology consulting</p><h3>PRISM</h3><p>Three client products, each built around a different decision: which truck needs a return load, where a farm is missing sales targets, and which menu items bring in the most revenue.</p><Link href="/projects/prism">Explore the client work <ArrowUpRight /></Link></div>
          </article>
          <article className="featured-project-card">
            <DispatchVisual />
            <div className="featured-project-copy"><p className="project-eyebrow">Soaring Eagle Roadlines</p><h3>Dispatch Command Centre</h3><p>I built a dispatch dashboard for a roughly 20-truck fleet. In my own use, daily tracking took about half as long.</p><div className="hero-project-links"><Link href="/projects/dispatch-command-centre">View case study <ArrowUpRight /></Link><Link href="/projects/dispatch-command-centre#sample-dispatch">Try with sample data <ArrowUpRight /></Link></div></div>
          </article>
          <article className="featured-project-card">
            <NBAVisual />
            <div className="featured-project-copy"><p className="project-eyebrow">Statistical modelling</p><h3>NBA Injury Risk Analysis</h3><p>A reproducible R analysis exploring injury risk through player characteristics, workload, and injury history.</p><Link href="/projects/nba-injury-risk">View case study <ArrowUpRight /></Link></div>
          </article>
          <article className="featured-project-card">
            <HousingRegressionVisual />
            <div className="featured-project-copy"><p className="project-eyebrow">Housing economics</p><h3>King County Housing Analysis</h3><p>A regression study of roughly 15,000 home sales, examining the property characteristics that explain differences in sale prices.</p><Link href="/projects/king-county-housing">View case study <ArrowUpRight /></Link></div>
          </article>
        </div>
        <div className="work-end-links"><Link href="/projects" className="secondary-button">Browse all projects <ArrowUpRight /></Link><Link href="/projects/loan-review" className="card-link">Try the loan review walkthrough <ArrowUpRight /></Link></div>
      </section>

      <section id="skills" className="skills-section">
        <div className="section-shell section-block">
          <div className="skills-heading"><div><p className="section-index">02 / Skills</p><h2>The tools behind the work.</h2></div><p>I use Excel to compare route margins, SQL to check housing records, and React to show coaches how a player’s test results change from season to season.</p></div>
          <div className="skills-grid">
            {skills.map((skill) => <article className="skill-card" key={skill.name}><div className="skill-mark">{skill.mark}</div><div><h3>{skill.name}</h3><p>{skill.detail}</p></div></article>)}
          </div>
          <div className="skill-depth" aria-label="Detailed technical capabilities">
            {skillGroups.map((group) => <article key={group.label}><h3>{group.label}</h3><p>{group.items}</p></article>)}
          </div>
        </div>
      </section>

      <section id="experience" className="experience-section">
        <div className="section-shell section-block">
          <div className="section-heading compact-heading"><p className="section-index">03 / Experience</p><h2>Where the work comes from.</h2></div>
          <div className="experience-grid">
            <div className="timeline">
              <article>
                <p className="timeline-date">Oct 2026 · Present</p><h3>PRISM</h3><p className="timeline-role">Founder &amp; Independent Technology Consultant</p>
                <div className="experience-story"><p>I run PRISM, an independent technology consulting practice for local businesses. I reach out to owners, work directly with the people doing the job, and use AI-assisted prototyping to build software around their requirements.</p><p>The work spans dispatch planning for a 20-truck fleet, sales targets and net profit for a pomegranate farm, and automated sales and purchase tracking for a pizza truck.</p></div>
                <Link className="card-link" href="/projects/prism">Explore PRISM →</Link>
              </article>
              <article id="freight-finance">
                <p className="timeline-date">Jul 2026 · Oct 2026</p><h3>Soaring Eagle Roadlines</h3><p className="timeline-role">Data &amp; Financial Analyst Intern · Fresno, California</p>
                <div className="experience-story"><p>Working inside a family transportation business made analytics very concrete. A late follow-up could leave a truck idle, an incomplete record could distort a margin, and a useful answer needed to fit the pace of the operation.</p><p>At Soaring Eagle Roadlines, I compared revenue, gross profit, fuel costs and transportation expenses by route. The owner and dispatchers used my weekly Excel dashboards to decide which routes to pursue or avoid. Twice-daily freight reviews and broker follow-ups helped me reconcile the numbers behind those decisions.</p></div>
                <div className="experience-evidence"><span><strong>≈50%</strong> less tracking time in individual use</span><span><strong>20</strong> trucks represented</span><span><strong>2× daily</strong> review rhythm</span></div>
              </article>
              <article>
                <p className="timeline-date">Sep 2025 · Jun 2026</p><h3>Aggie Sports Analytics</h3><p className="timeline-role">Data Analyst · Davis, California</p>
                <div className="experience-story"><p>In a six-person Aggie Sports Analytics team, I met with UC Davis Football coaches and strength staff to learn what they wanted to compare across players and seasons. We used their feedback in our weekly meetings to refine the dashboard.</p><p>I presented our work to industry judges at the ASA Case Competition. Club workshops and events, including UCB SAGB, also gave me a chance to exchange ideas with other sports analysts.</p></div>
                <div className="experience-evidence"><span><strong>6</strong> cross-functional contributors</span><span><strong>Multi-year</strong> athlete records</span><span><strong>Delivered</strong> to football staff</span></div>
              </article>
              <article>
                <p className="timeline-date">Sep 2022 · Jun 2026</p><h3>University of California, Davis</h3><p className="timeline-role">B.S. Statistics (Applied) · Minor in Managerial Economics</p>
                <div className="experience-story"><p>Statistics gave structure to the way I already approached decisions, while managerial economics made me think more carefully about the business behind the numbers. My coursework covered regression and statistical modelling, time series and forecasting, statistical data science, econometrics, operations research, and financial economics.</p></div>
              </article>
            </div>
            <div className="experience-aside">
              <div className="personal-note-card"><p className="capability-label">How I work</p><p>I like to start with the decision someone has to make. A pizza truck owner can ask which item sells the most and which brings in the most revenue. Those sound like the same question until you put the two rankings side by side.</p></div>
              <div className="personal-note-card"><p className="capability-label">Current direction</p><p>I’d like to work in business and technology consulting, close enough to the people using a tool to hear what it gets right and what still takes too much effort. I especially enjoy questions about costs, margins, and how a business runs day to day.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-shell about-section">
        <div className="about-label"><p className="section-index">04 / About</p></div>
        <div className="about-copy">
          <p className="about-lead">Analysis was already how I thought.</p>
          <div className="about-story">
            <p>Before I knew analytics was a profession, it was already how I moved through the world. I compared options, looked for patterns, questioned assumptions, and kept researching until a decision made sense. In high school, statistics gave that habit structure and showed me that the way I naturally approached problems could become useful work.</p>
            <p>That realisation took me to UC Davis, where I earned a B.S. in Statistics (Applied) with a minor in Managerial Economics. Since then, I have brought the same approach to athlete performance, transportation operations, housing data, and financial analysis. I like learning how a system works from the inside, noticing what may have been overlooked, and building an answer that remains useful beyond the presentation.</p>
            <p>I am equally shaped by what happens away from a screen. I am competitive about sport, devoted to the Raiders and Warriors, and happiest around good friends and new experiences. I play soccer, lift, follow basketball and golf, and love travelling because unfamiliar places and cultures change how you see your own. At home, that curiosity usually becomes Neapolitan pizza or an espresso I am still trying to perfect. I care about craft, conversation, and enjoying the process as much as the result.</p>
          </div>
          <div className="about-gallery" aria-label="Life outside work and school">
            <figure className="about-gallery-card about-gallery-wide">
              <img src="/asa-soccer-team.jpeg" loading="lazy" decoding="async" alt="Yuvraj with the Aggie Sports Analytics soccer team after a match" />
              <figcaption><span>Team</span><strong>ASA soccer, outside the analytics room</strong></figcaption>
            </figure>
            <figure className="about-gallery-card">
              <img src="/neapolitan-pizza.jpeg" loading="lazy" decoding="async" alt="A Neapolitan pizza made by Yuvraj at home" />
              <figcaption><span>Craft</span><strong>Neapolitan pizza, made at home</strong></figcaption>
              <Link href="/a-little-flour" className="pizza-secret-link" aria-label="Follow my pizza-making journey" prefetch={false} />
            </figure>
          </div>
        </div>
      </section>

      <section id="contact" className="contact-section">
        <div className="section-shell contact-inner">
          <div className="contact-intro"><p className="footer-kicker">Contact</p><h2>Let&apos;s start a conversation.</h2><p>I&apos;m open to opportunities, collaborations, and thoughtful introductions.</p><div className="contact-direct"><a href="mailto:ysriyar30@gmail.com">Email</a><a href="tel:+15103424349">Phone</a><a href="https://www.linkedin.com/in/yuvrajriyar" target="_blank" rel="noreferrer">LinkedIn</a></div></div>
          <ContactForm />
        </div>
      </section>

      <footer><div className="footer-bottom section-shell"><span>© 2026 Yuvraj Riyar</span><div><a href="mailto:ysriyar30@gmail.com">Email</a><a href="https://github.com/yuvrajriyar" target="_blank" rel="noreferrer">GitHub</a><Link href="/references">References</Link></div></div></footer>
    </main>
  );
}
