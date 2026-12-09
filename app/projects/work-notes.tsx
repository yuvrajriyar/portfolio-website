import type { ReactNode } from "react";

export function WorkNote({ id, label, title, children }: { id?: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="section-shell work-note" aria-label={label}>
      <div><p className="section-index">{label}</p><h2>{title}</h2></div>
      <div className="work-note-copy">{children}</div>
    </section>
  );
}
