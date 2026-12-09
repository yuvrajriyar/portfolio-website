import Link from "next/link";
import { CaseStudyHeader } from "../case-study-components";
import { LoanSample } from "../workflow-demo";
import { WorkNote } from "../work-notes";

export const metadata = {
  title: "Loan review walkthrough | Yuvraj Riyar",
  description: "An interactive illustration of how a loan analyst can move from an exception queue to a decision.",
};

export default function LoanReviewPage() {
  return (
    <main className="subpage estate-case-study">
      <CaseStudyHeader />
      <section className="estate-hero section-shell">
        <p className="section-index">Analytics walkthrough · Sample data</p>
        <h1>From flagged loan to next action.</h1>
        <p className="estate-deck">A public walkthrough inspired by the review flow I built in Prophecy. It uses fictional cases and shows how I would explain the workflow to the person reviewing the loans.</p>
      </section>
      <WorkNote label="01 / Read the queue" title="Start with the reason.">
        <p>Open and closed loans can both have outstanding balances. Keeping the reasons separate helps the reviewer decide whether to follow up on a payment or reconcile a closed record.</p>
        <LoanSample />
      </WorkNote>
      <WorkNote label="02 / Check the evidence" title="A flag tells you where to look.">
        <p>For each exception, I’d show the recorded status, expected payment and account activity. Before handing the queue over, I’d test that a single changed input creates one new exception and that restoring the source removes it.</p>
        <Link className="secondary-button" href="/projects">Back to projects</Link>
      </WorkNote>
    </main>
  );
}
