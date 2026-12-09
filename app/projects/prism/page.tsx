import type { Metadata } from "next";
import { WorkNote } from "../work-notes";
import Link from "next/link";
import Image from "next/image";
import { CaseStudyHeader, CaseStudyHero, ExternalArrow } from "../case-study-components";

const site = "https://prism-75v.pages.dev";
export const metadata: Metadata = {
  title: "PRISM | Yuvraj Riyar",
  description: "Three custom tools for fleet dispatch, farm profitability and food truck sales, built directly with local owners and operators.",
};

const contributions = [
  ["Fleet dispatch", "A Python, Streamlit and SQLite dashboard brings ETAs and truck availability into one view so dispatchers can prioritize return loads across 20 trucks."],
  ["Farm profitability", "A pomegranate farm dashboard tracks sales, costs and net profit. Comparing revenue with targets helps the owner identify gaps and focus marketing."],
  ["Food truck sales", "Automated sales and purchase tracking shows a pizza truck operator which items sell the most units and which contribute the most revenue."],
];

export default function PrismPage() {
  return (
    <main className="subpage estate-case-study project-case-study prism-case-study">
      <CaseStudyHeader />
      <CaseStudyHero
        status="Independent technology consulting"
        eyebrow="PRISM / Modern Professional Services"
        title="PRISM"
        website={site}
        deck="I run PRISM, an independent technology consulting practice for local businesses. I reach out to owners, work directly with the people doing the job, and use AI-assisted prototyping to build software around their requirements."
        facts={[
          { label: "Role", value: "Founder · Independent Technology Consultant" },
          { label: "Started", value: "October 2026" },
          { label: "Audience", value: "Local and family-owned businesses" },
          { label: "Website stack", value: "React · TypeScript · Vite · WebGL" },
        ]}
      ><figure className="prism-product-shot"><Image src="/images/prism-home.jpg" alt="PRISM public homepage with its geometric logo, glass navigation and business-focused introduction" width={1348} height={926} sizes="(max-width: 900px) 100vw, 85vw" /><figcaption>The current public website: PRISM’s own identity, offer and founder-led approach.</figcaption></figure></CaseStudyHero>

      <section id="project-story" className="estate-overview">
        <div className="section-shell estate-overview-grid">
          <div><p className="section-index">01 / Why I’m building it</p><h2>The work starts with a conversation.</h2></div>
          <div className="estate-narrative"><p>Working inside a family transportation business showed me how much of an operation can depend on scattered records, manual updates and someone remembering to follow up. A well-chosen tool can help, but only if you understand the working day first.</p><p>I work directly with owners and operators to define what their software needs to do. For a dispatcher, that means seeing the next available truck. For a farm owner, it means knowing how far sales are from target.</p><p>The relationship matters to me as much as the implementation. I want people to feel comfortable asking questions, giving feedback and knowing who is responsible for the work.</p></div>
          <aside className="estate-principle"><span>Working principle</span><p>Start with one improvement worth making. Use AI when it helps and conventional software when it is the better choice.</p></aside>
        </div>
      </section>

      <WorkNote label="Featured client case" title="From scattered updates to one dispatch queue.">
        <div className="work-compare"><article><h3>Before</h3><p>Check delivery dates, estimate when trucks will be empty, and track broker follow-ups across separate records.</p></article><article><h3>After</h3><p>Review truck availability, delivery ETAs and return-load urgency in one dashboard during morning and afternoon reviews.</p></article></div>
        <p>I put truck availability and return-load priority together because that is the decision dispatchers need to make first. In my own use, daily tracking took roughly half as long.</p>
        <Link className="primary-button" href="/projects/dispatch-command-centre#sample-dispatch">Try the sample dispatch queue</Link>
      </WorkNote>

      <section className="section-shell estate-section">
        <div className="estate-section-heading"><p className="section-index">02 / Built so far</p><h2>Three products built with clients.</h2></div>
        <div className="project-contribution-grid">{contributions.map(([title, detail], index) => <article key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{detail}</p></article>)}</div>
      </section>

      <section className="project-flow-section"><div className="section-shell">
        <div className="estate-section-heading"><p className="section-index">03 / Opportunity Blueprint</p><h2>From a broad idea to a brief we can discuss.</h2></div>
        <div className="project-flow-grid">
          <article><span>01</span><h3>Understand</h3><p>Describe the business, the current workflow and the outcome you want. Follow-up questions adapt to the goal.</p></article>
          <article><span>02</span><h3>Explore</h3><p>Choose a visual direction, add reference images and record practical constraints.</p></article>
          <article><span>03</span><h3>Review</h3><p>Check the assembled brief, edit answers and revisit earlier steps without losing the session.</p></article>
          <article><span>04</span><h3>Share</h3><p>Export text or JSON to share directly with me. The five-step form stays in browser memory and does not submit an enquiry.</p></article>
        </div>
        <figure className="prism-product-shot prism-blueprint-shot"><Image src="/images/prism-blueprint.jpg" alt="The first step of PRISM’s Opportunity Blueprint, with four selectable business workflow goals and progress indicator" width={1348} height={926} sizes="(max-width: 900px) 100vw, 85vw" /><figcaption>The working discovery interface. Conditional questions lead to an editable brief that can be exported as text or JSON.</figcaption></figure>
        <p className="prism-site-link"><a className="card-link" href={`${site}/#blueprint`} target="_blank" rel="noreferrer">Explore the discovery tool ↗</a></p>
      </div></section>

      <section className="section-shell estate-section">
        <div className="estate-section-heading"><p className="section-index">04 / Technical decisions</p><h2>Careful presentation. Clear behaviour.</h2></div>
        <div className="project-feature-list">
          <article><strong>React and TypeScript</strong><p>Separate components for navigation, optical surfaces, graphics and discovery. Typed branching logic keeps the brief-building workflow explicit.</p></article>
          <article><strong>Selective glass</strong><p>Liquid Glass React provides optics in the navigation and secondary hero control. Text-heavy sections use simpler, readable surfaces; reduced-motion and transparency preferences receive simpler treatments.</p></article>
          <article><strong>Custom WebGL prism</strong><p>A lazy-loaded shader creates the brand’s optical centrepiece, with a fallback when graphics are unavailable. It simulates optics within the canvas.</p></article>
          <article><strong>Browser-local discovery</strong><p>Reference images and answers stay in the current browser session. There are no AI calls or server submissions in the Blueprint; refreshing clears the session.</p></article>
          <article><strong>Checks and source control</strong><p>TypeScript and production-build checks, six discovery and graphics logic tests, and DOM checks for branching, validation, editing, exports and navigation. The source is maintained in a private GitHub repository.</p></article>
        </div>
      </section>

      <section className="estate-limitations"><div className="section-shell estate-limitations-grid">
        <div><p className="section-index">05 / Current progress</p><h2>From discovery to delivery.</h2></div>
        <div><p>The three client tools are separate from PRISM’s public discovery website. The Blueprint helps owners describe a new project before we discuss its scope directly.</p><p><Link href="/projects/dispatch-command-centre">Read the fleet dispatch case study →</Link></p></div>
      </div></section>

      <section className="estate-footer-cta section-shell">
        <div><p className="section-index">See the current product</p><h2>Explore PRISM.</h2><p>Visit the public website and try the Opportunity Blueprint. This case study will grow alongside the work.</p></div>
        <a className="primary-button" href={site} target="_blank" rel="noreferrer">Visit PRISM <ExternalArrow /></a>
      </section>
      <footer className="subpage-footer section-shell"><span>© 2026 Yuvraj Riyar</span><Link href="/projects">Return to projects</Link></footer>
    </main>
  );
}
