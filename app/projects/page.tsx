import DeparturePreview from "../departure-preview";
import Link from "next/link";
import { DispatchVisual, EstateFlowVisual, HousingRegressionVisual, NBAVisual, PrismVisual, ProTechVisual } from "../project-visuals";

const projects = [
  {
    eyebrow: "Independent build · Housing analytics",
    title: "EstateFlow",
    description: "I matched Zillow rents and home values by ZIP code and month: 462,410 records across 8,424 ZIP codes. Explore the market dashboard, its data checks, and a separate forecast experiment.",
    stack: ["Python", "PostgreSQL", "SQL", "Power BI", "DAX", "Next.js", "CI"],
    href: "https://github.com/yuvrajriyar/EstateFlow",
    detailsHref: "/projects/estateflow",
    demoHref: "/projects/estateflow/dashboard",
    visual: <EstateFlowVisual />,
  },
  {
    eyebrow: "Work in progress · Travel optimisation",
    title: "ChronoRoute",
    description: "On my drives from Fresno to Tustin, I wondered how much time behind the wheel I could save by leaving later. I built a planner that weighs a shorter drive against an earlier arrival. Try it with illustrative times.",
    stack: ["JavaScript", "Multi-objective optimisation", "Backtesting"],
    detailsHref: "/projects/chronoroute",
    demoHref: "/projects/chronoroute#example",
    status: "Prototype · Illustrative data",
    visual: <DeparturePreview />,
  },
  {
    eyebrow: "Team project · Athlete performance",
    title: "ProTech",
    description: "Our team built a platform for UC Davis Football staff to compare players across seasons. I developed React and Chart.js visualizations and validated multi-year testing records in Supabase.",
    stack: ["React", "Supabase", "Recharts", "Data validation"],
    href: "https://github.com/AggieSportsAnalytics/ProTech",
    detailsHref: "/projects/protech",
    visual: <ProTechVisual />,
  },
  {
    eyebrow: "Founder-led venture · October 2026",
    title: "PRISM",
    description: "The work spans dispatch planning for a 20-truck fleet, sales targets and net profit for a pomegranate farm, and automated sales and purchase tracking for a pizza truck.",
    stack: ["React", "TypeScript", "Vite", "WebGL", "Product design", "Discovery"],
    detailsHref: "/projects/prism",
    status: "Independent technology consulting",
    visual: <PrismVisual />,
  },
  {
    eyebrow: "Work in progress · Independent product",
    title: "Pizza Command Centre",
    description: "I’m building the tool I wanted for my own pizza nights. It turns a menu into dough quantities, a shopping list and a cooking timeline that adjusts as I go.",
    stack: ["TypeScript", "JavaScript", "IndexedDB", "Product design"],
    detailsHref: "/projects/pizza-command-centre",
    status: "Private prototype",
    visual: <div className="project-visual" style={{display:"grid",placeItems:"center",padding:"6%",background:"radial-gradient(ellipse at center,#37261b,#151412)"}}>
      <svg viewBox="0 0 480 200" width="100%" role="img" aria-label="Pizza preparation timeline: chill at 6:30 pm, shape at 1:30 pm the following day and bake at 7:30 pm">
        <text x="20" y="30" fill="#ffbd92" fontSize="13" letterSpacing="2">FRIDAY SERVICE</text>
        <path d="M36 105 H444" stroke="#897363" strokeWidth="2" />
        {["Cold rest","Shape","Bake"].map((name,i)=><g key={name} transform={"translate("+(80+i*160)+" 105)"} textAnchor="middle">
          <circle r="10" fill={["#94d7e7","#9adfbc","#ff9d68"][i]}/><text y="-24" fontSize="17" fill="#ddd6c9">{name}</text>
          <text y="46" fontSize="22" fill="#fff">{["6:30 pm","1:30 pm","7:30 pm"][i]}</text>
          <text y="70" fontSize="14" fill="#c8bcad">{i?"Friday":"Thursday"}</text>
        </g>)}
      </svg>
    </div>,
  },
  {
    eyebrow: "Operations analytics · Soaring Eagle Roadlines",
    title: "Dispatch Command Centre",
    description: "A practical dispatch tool for tracking active loads across a 20-truck fleet, estimating empty dates, prioritising backloads, and making twice-daily planning easier.",
    stack: ["Python", "Streamlit", "SQLite", "Pandas"],
    detailsHref: "/projects/dispatch-command-centre",
    demoHref: "/projects/dispatch-command-centre#sample-dispatch",
    visual: <DispatchVisual />,
  },
  {
    eyebrow: "Housing economics · Statistical modelling",
    title: "King County Housing Market Analysis",
    description: "A multiple-linear-regression study of roughly 15,000 home sales, examining how structural, quality, and geographic characteristics influence sale prices and testing which findings remain defensible under model diagnostics.",
    stack: ["R", "Multiple regression", "ANOVA", "Diagnostics"],
    detailsHref: "/projects/king-county-housing",
    status: "Academic analysis",
    visual: <HousingRegressionVisual />,
  },
  {
    eyebrow: "Statistical modelling",
    title: "NBA Injury Risk Analysis",
    description: "A team academic analysis examining NBA injury risk through player characteristics, workload, and injury-history data, with reproducible modelling and documentation in R.",
    stack: ["R", "Statistics", "Data cleaning", "Visualisation"],
    href: "https://github.com/yuvrajriyar/STA-141A-NBA-INJURIES",
    detailsHref: "/projects/nba-injury-risk",
    visual: <NBAVisual />,
  },

];

export default function ProjectsPage() {
  return (
    <main className="subpage portfolio-gallery">
      <header className="subpage-header section-shell">
        <Link className="classic-mark" href="/" aria-label="Return home"><img src="/yr-badge.svg" width={64} height={64} alt="" aria-hidden="true" /></Link>
        <nav><Link href="/">Home</Link><Link href="/projects">Projects</Link><Link href="/references">References</Link></nav>
        <a className="header-contact" href="mailto:ysriyar30@gmail.com">Contact</a>
      </header>
      <section className="subpage-intro section-shell">
        <p className="section-index">Portfolio</p>
        <h1>Project portfolio.</h1>
        <p>Start with EstateFlow to explore a local housing market, or ProTech to see how our team turned athlete testing records into comparisons coaches could use.</p>
      </section>
      <section className="project-gallery section-shell">
        {projects.map((project, index) => (
          <article className={index === 0 ? "gallery-card gallery-featured" : "gallery-card"} key={project.title}>
            {project.visual}
            <div className="gallery-card-copy">
              <div className="gallery-card-meta"><p>{project.eyebrow}</p></div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              <div className="tag-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="card-actions">
                {project.detailsHref ? <Link className="card-link" href={project.detailsHref}>View case study →</Link> : null}
                {project.demoHref ? <Link className="card-link" href={project.demoHref}>Try the demo →</Link> : null}
                {project.href ? <a className="card-link" href={project.href} target="_blank" rel="noreferrer">View repository ↗</a> : <span className="card-status">{project.status ?? "Private operational system"}</span>}
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="section-shell work-note" aria-label="Interactive project walkthrough">
        <div><p className="section-index">Interactive walkthrough</p><h2>Loan review</h2></div>
        <div className="work-note-copy"><p>Explore a fictional exception queue and decide which records need follow-up or reconciliation. No sign-in or live financial data required.</p><Link className="primary-button" href="/projects/loan-review">Try the loan review walkthrough</Link></div>
      </section>
      <footer className="subpage-footer section-shell"><span>© 2026 Yuvraj Riyar</span><Link href="/">Return home</Link></footer>
    </main>
  );
}
