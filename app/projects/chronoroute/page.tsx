import Link from "next/link";
import DeparturePreview from "../../departure-preview";
import { CaseStudyHeader, CaseStudyHero } from "../case-study-components";

export const metadata = { title: "ChronoRoute | Yuvraj Riyar", description: "Work in progress. Try a departure optimiser using illustrative journey times." };

const notes = [
  ["Why I built it", "When driving from Fresno to Tustin, I kept asking whether leaving later could save enough driving time to be worth the wait. At the starting setting above, waiting two hours cuts the example drive by 30 minutes. I arrive 90 minutes later. Move the slider towards an earlier arrival to see when that choice changes."],
  ["How the decision works", "The example compares 73 departures from 12:30 to 6:30 PM. Each score is the driving time plus the arrival priority multiplied by the minutes waited. With a 20% weight, waiting 120 minutes costs 24 points. Saving 30 minutes of driving outweighs that cost. At 25%, the two options tie and the earlier arrival wins."],
  ["What works today", "The full browser prototype supports US city and ZIP search, deadlines in the destination’s time zone and a comparison of options where improving one outcome means giving up another. Drivers can supply their own estimates or use medians from logged drives. The history check predicts each day from earlier dates and measures the average absolute error."],
  ["What I still need to prove", "The slider uses a fixed illustrative curve. National location search is available in the prototype, but live traffic predictions and observed time savings are still unverified. My next step is to test licensed travel-time data against completed journeys and compare accuracy with a simple historical baseline."]
];
export default function ChronoRoutePage(){
  return <main className="subpage estate-case-study project-case-study">
    <CaseStudyHeader />
    <CaseStudyHero title="ChronoRoute" status="Work in progress · v0.2" eyebrow="Independent project / Operations research"
      deck="When should I leave? Adjust the slider below to see how a preference for arriving earlier changes the recommendation. The example uses illustrative travel times."
      facts={[{label:"Role",value:"Independent developer"},{label:"Method",value:"Weighted optimisation"},{label:"Demo",value:"Fresno to Tustin"},{label:"Data",value:"Illustrative only"}]}>
      <DeparturePreview interactive />
    </CaseStudyHero>
    <div id="project-story">{notes.map(([title,copy])=><section className="section-shell work-note" key={title}><h2>{title}</h2><div className="work-note-copy"><p>{copy}</p></div></section>)}</div>
    <footer className="subpage-footer section-shell"><span>© 2026 Yuvraj Riyar</span><Link href="/projects">All projects →</Link></footer>
  </main>
}