"use client";

import { useState } from "react";
import Link from "next/link";
import { CaseStudyHeader, CaseStudyHero } from "../case-study-components";

const features = [
  ["Plan the dough", "I use baker’s percentages to work backwards from the number and weight of dough balls. Flour and water already in the biga count towards the final dough."],
  ["Shop for the menu", "Change the toppings on a single pizza and the grocery list updates across the whole order, accounting for pantry stock and pack sizes."],
  ["Learn from each bake", "The cooking guide records actual timing. I can save photos and tasting notes, then repeat the session with a different flour blend or mixing routine."]
];

function clock(minutes: number) {
  const h = Math.floor(minutes / 60) % 24;
  return (h % 12 || 12) + ":" + String(minutes % 60).padStart(2,"0") + (h < 12 ? " am" : " pm");
}

export default function PizzaProject() {
  const [delay,setDelay] = useState(30);
  const start = 18 * 60 + delay;
  return <main className="subpage estate-case-study project-case-study">
    <CaseStudyHeader />
    <CaseStudyHero status="Work in progress · Private prototype" eyebrow="Independent project · Kitchen software"
      title="Pizza Command Centre"
      deck="I started making pizza with biga, a firm preferment, and quickly found that the maths was the easy part. If I finished mixing half an hour late, I had to rethink the rest of the day. I’m building a planner that follows what actually happens in the kitchen."
      facts={[{label:"Role",value:"Product design and development"},{label:"Built with",value:"TypeScript, JavaScript, CSS and IndexedDB"},{label:"Current focus",value:"Live scheduling and kitchen trials"}]}>
      <section id="timing" style={{background:"#181714",color:"#f6eee2",padding:"clamp(20px,4vw,48px)",borderRadius:24,border:"1px solid #42392d"}}>
        <p className="section-index">Interactive example · 19-hour cold rest</p>
        <h2 style={{fontSize:"clamp(26px,4vw,46px)",margin:"12px 0 24px"}}>What if mixing runs late?</h2>
        <label htmlFor="delay">Time into the fridge: {clock(start)} on Thursday</label>
        <input type="range" id="delay" aria-valuetext={clock(start)} min={0} max={180} step={15} value={delay} onChange={e=>setDelay(Number(e.target.value))} style={{display:"block",width:"100%",height:44,accentColor:"#ff9d68"}} />
        <div aria-live="polite" style={{display:"flex",flexWrap:"wrap",gap:24,justifyContent:"space-between",paddingBlock:20}}>
          {["Refrigerate · Thu","Divide & ball · Fri","First bake · Fri"].map((label,i)=><div key={label}>{label}<strong style={{display:"block",fontSize:"clamp(24px,3vw,36px)",color:"#ffb38b",fontVariantNumeric:"tabular-nums"}}>{clock(start+[0,1140,1500][i])}</strong></div>)}
        </div>
        <p style={{lineHeight:1.6,color:"#d4cabe"}}>Move the slider to change the start time. This example preserves a 19-hour cold rest and a six-hour proof. It calculates the schedule, not when the dough will be ready.</p>
      </section>
    </CaseStudyHero>
    <section id="project-story" className="section-shell estate-section">
      <div className="estate-section-heading"><p className="section-index">Inside the prototype</p><h2>One plan, from flour to first slice.</h2></div>
      <div className="project-contribution-grid">{features.map(([title,detail],i)=><article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{detail}</p></article>)}</div>
    </section>
    <section className="section-shell work-note">
      <div><p className="section-index">Next experiment</p><h2>Why did the dough spread?</h2></div>
      <div className="work-note-copy"><p>Some of my dough looked beautifully airy but lost its shape as soon as I took it out of the tray. I’m testing how mixing and fermentation affect structure and gas retention, changing one variable at a time.</p><p>The app stores sessions locally. I’m testing the workflow in my own kitchen before opening it to others.</p><Link className="card-link" href="/projects">All projects →</Link></div>
    </section>
  </main>
}