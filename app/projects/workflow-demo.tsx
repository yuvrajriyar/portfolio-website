"use client";

import { useState } from "react";

type Example = { label: string; status: string; next: string };

const trucks: Example[] = [
  { label: "Truck A", status: "Empty today · no return load", next: "Search for a return load first. The truck is available now and waiting adds idle time." },
  { label: "Truck B", status: "Unloads tomorrow morning", next: "Start the next search now, but keep Truck A first in the queue." },
  { label: "Truck C", status: "Return load confirmed", next: "Monitor the delivery ETA. No new load search is needed unless the schedule changes." },
];
const loans: Example[] = [
  { label: "Loan A", status: "Open loan · overdue balance", next: "Queue for follow-up. Review the scheduled payment and recent account activity before deciding whom to contact." },
  { label: "Loan B", status: "Closed loan · outstanding balance", next: "Queue for reconciliation. Confirm the closing record and check whether a payment was posted after closure." },
  { label: "Loan C", status: "Open loan · payments current", next: "Keep it out of the exception queue. The sample review rules do not flag this record." },
];

function WorkflowDemo({ examples, label }: { examples: Example[]; label: string }) {
  const [selected, setSelected] = useState(0);
  return (
    <div className="workflow-demo">
      <div className="workflow-options" role="group" aria-label={label}>
        {examples.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
            <strong>{item.label}</strong><span>{item.status}</span>
          </button>
        ))}
      </div>
      <div className="workflow-decision" aria-live="polite">
        <p className="section-index">Next action</p><p>{examples[selected].next}</p>
      </div>
    </div>
  );
}
export function DispatchSample() { return <WorkflowDemo examples={trucks} label="Sample trucks" />; }
export function LoanSample() { return <WorkflowDemo examples={loans} label="Sample loans" />; }
