"use client";

import { useId, useState } from "react";

type Stage = 0 | 1 | 2;

const views = [
  {
    label: "Save",
    where: "Saved in ChatGPT",
    state: "Draft",
    title: "Start with the browser version.",
    body: "We want to test the workflow before committing to a mobile app.",
    foot: "A connected agent saves the decision and its reason. Not the whole chat.",
  },
  {
    label: "Review",
    where: "Reviewed in Wibee",
    state: "Reviewed",
    title: "Browser first. Mobile after the pilot.",
    body: "The agent you chose as reviewer checked it. The original reason stays attached.",
    foot: "Drafts and reviewed records are always marked, so nobody mistakes one for the other.",
  },
  {
    label: "Continue",
    where: "Picked up in Claude Code",
    state: "Picked up",
    title: "“Why did we put the mobile app on hold?”",
    body: "You chose to test the workflow in a browser first, before investing in a mobile app.",
    foot: "An agent in another app looks it up and carries on from there.",
  },
] as const;

function waggle(x1: number, x2: number, y: number, amp: number, seg: number) {
  const pts: string[] = [`${x1},${y}`];
  let up = true;
  for (let x = x1 + seg; x < x2 - seg / 2; x += seg) {
    pts.push(`${x},${y + (up ? -amp : amp)}`);
    up = !up;
  }
  pts.push(`${x2},${y}`);
  return pts.join(" ");
}

function waggleV(y1: number, y2: number, x: number, amp: number, seg: number) {
  const pts: string[] = [`${x},${y1}`];
  let left = true;
  for (let y = y1 + seg; y < y2 - seg / 2; y += seg) {
    pts.push(`${x + (left ? -amp : amp)},${y}`);
    left = !left;
  }
  pts.push(`${x},${y2}`);
  return pts.join(" ");
}

const NAVY = "#051F5B";
const WAX = "#FBF0D2";
const HONEY = "#F2D28B";

function Station({ cx, cy, r, active, icon, terminal }: { cx: number; cy: number; r: number; active: boolean; icon: string; terminal?: boolean }) {
  const s = r * 1.1;
  return (
    <g className="wh-station" data-active={active}>
      <circle cx={cx} cy={cy} r={r + 7} fill="none" stroke={NAVY} strokeWidth={2} className="wh-station-ring" />
      <circle cx={cx} cy={cy} r={r} fill={WAX} stroke={NAVY} strokeWidth={2.5} />
      <image href={icon} x={cx - s / 2} y={cy - s / 2} width={s} height={s} />
      {terminal && (
        <g>
          <rect x={cx + r * 0.3} y={cy + r * 0.3} width={r * 0.56} height={r * 0.56} rx={4} fill={NAVY} />
          <path d={`M${cx + r * 0.42} ${cy + r * 0.45}l${r * 0.12} ${r * 0.12}-${r * 0.12} ${r * 0.12}M${cx + r * 0.6} ${cy + r * 0.72}h${r * 0.15}`} stroke={HONEY} strokeWidth={1.8} fill="none" />
        </g>
      )}
    </g>
  );
}

function Hub({ cx, cy, r, active }: { cx: number; cy: number; r: number; active: boolean }) {
  return (
    <g className="wh-station" data-active={active}>
      <circle cx={cx} cy={cy} r={r + 7} fill="none" stroke={NAVY} strokeWidth={2} className="wh-station-ring" />
      <circle cx={cx} cy={cy} r={r} fill={NAVY} />
      <image href="/brand/wibee-logo-on-dark.svg" x={cx - r * 0.6} y={cy - r * 0.68} width={r * 1.2} height={r * 1.36} />
    </g>
  );
}

function DesktopDance({ stage }: { stage: Stage }) {
  const y = 200;
  const L = 220;
  const R = 760;
  const C = 490;
  return (
    <svg className="wh-dance wh-dance-wide" viewBox="0 0 980 390" role="img" aria-label="Diagram: a decision is saved in ChatGPT, reviewed in Wibee, then picked up in Claude Code. Cursor and Claude can read the same record. The run points toward a shared goal.">
      <defs>
        <marker id="wh-ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={NAVY} /></marker>
      </defs>
      <path d={`M${R},${y} A270,150 0 0 0 ${L},${y}`} fill="none" stroke={NAVY} strokeWidth={2.5} markerEnd="url(#wh-ah)" />
      <path d={`M${R},${y} A270,150 0 0 1 ${L},${y}`} fill="none" stroke={NAVY} strokeWidth={2.5} strokeDasharray="2 9" strokeLinecap="round" />
      <polyline points={waggle(L + 30, R - 30, y, 10, 20)} fill="none" stroke={NAVY} strokeWidth={3.5} strokeLinejoin="round" markerEnd="url(#wh-ah)" />
      <line x1={C} y1={y} x2={700} y2={24} stroke={NAVY} strokeWidth={1.5} strokeDasharray="6 6" />
      <path d={`M${C + 70},${y} A70,70 0 0 0 ${C + 53},${y - 46}`} fill="none" stroke={NAVY} strokeWidth={1.5} />
      <text x={C + 82} y={y - 22} className="wh-svg-small">direction</text>
      <text x={712} y={22} className="wh-svg-label">Goal: launch the pilot</text>
      <g className="wh-station" data-active={stage === 1}>
        <rect x={C - 62} y={36} width={124} height={30} rx={15} fill={NAVY} />
        <text x={C} y={56} textAnchor="middle" className="wh-svg-pill">Reviewed</text>
      </g>
      <Station cx={L} cy={y} r={34} active={stage === 0} icon="/brand/hosts/chatgpt.svg" />
      <Hub cx={C} cy={y} r={40} active={stage === 1} />
      <Station cx={R} cy={y} r={34} active={stage === 2} icon="/brand/hosts/claude.svg" terminal />
      <text x={L} y={264} textAnchor="middle" className="wh-svg-label">Saved in ChatGPT</text>
      <text x={R} y={264} textAnchor="middle" className="wh-svg-label">Picked up in Claude Code</text>
      <text x={C} y={376} textAnchor="middle" className="wh-svg-note">Cursor and Claude read the same record</text>
      <circle className="wh-bee" r={7} fill={NAVY}>
        <animateMotion dur="6s" repeatCount="indefinite" path={`M${L},${y} L${R},${y} A270,150 0 0 0 ${L},${y} L${R},${y} A270,150 0 0 1 ${L},${y}`} />
      </circle>
    </svg>
  );
}

function MobileDance({ stage }: { stage: Stage }) {
  const x = 170;
  const T = 92;
  const B = 372;
  const C = 232;
  return (
    <svg className="wh-dance wh-dance-tall" viewBox="0 0 340 470" role="img" aria-label="Diagram: a decision is saved in ChatGPT, reviewed in Wibee, then picked up in Claude Code. Cursor and Claude can read the same record.">
      <defs>
        <marker id="wh-ah-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill={NAVY} /></marker>
      </defs>
      <path d={`M${x},${B} A120,140 0 0 0 ${x},${T}`} fill="none" stroke={NAVY} strokeWidth={2.5} markerEnd="url(#wh-ah-m)" />
      <path d={`M${x},${B} A120,140 0 0 1 ${x},${T}`} fill="none" stroke={NAVY} strokeWidth={2.5} strokeDasharray="2 9" strokeLinecap="round" />
      <polyline points={waggleV(T + 30, B - 30, x, 9, 18)} fill="none" stroke={NAVY} strokeWidth={3} strokeLinejoin="round" markerEnd="url(#wh-ah-m)" />
      <g className="wh-station" data-active={stage === 1}>
        <rect x={x + 120 - 44} y={C - 15} width={88} height={30} rx={15} fill={NAVY} />
        <text x={x + 120} y={C + 5} textAnchor="middle" className="wh-svg-pill">Reviewed</text>
      </g>
      <Station cx={x} cy={T} r={30} active={stage === 0} icon="/brand/hosts/chatgpt.svg" />
      <Hub cx={x} cy={C} r={34} active={stage === 1} />
      <Station cx={x} cy={B} r={30} active={stage === 2} icon="/brand/hosts/claude.svg" terminal />
      <text x={x} y={38} textAnchor="middle" className="wh-svg-label">Saved in ChatGPT</text>
      <text x={x} y={B + 62} textAnchor="middle" className="wh-svg-label">Picked up in Claude Code</text>
      <text x={x} y={B + 86} textAnchor="middle" className="wh-svg-note">Cursor and Claude read the same record</text>
      <circle className="wh-bee" r={6} fill={NAVY}>
        <animateMotion dur="6s" repeatCount="indefinite" path={`M${x},${T} L${x},${B} A120,140 0 0 0 ${x},${T} L${x},${B} A120,140 0 0 1 ${x},${T}`} />
      </circle>
    </svg>
  );
}

export default function WaggleHero() {
  const [stage, setStage] = useState<Stage>(0);
  const id = useId();
  const view = views[stage];
  return (
    <div className="wh-plate">
      <div className="wh-diagram">
        <DesktopDance stage={stage} />
        <MobileDance stage={stage} />
      </div>
      <div className="wh-record-col">
        <div className="wh-tabs" role="tablist" aria-label="Follow one decision between apps">
          {views.map((v, i) => (
            <button
              key={v.label}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === stage}
              aria-controls={`${id}-panel`}
              tabIndex={i === stage ? 0 : -1}
              onClick={() => setStage(i as Stage)}
              onKeyDown={(event) => {
                let next = i;
                if (event.key === "ArrowRight") next = (i + 1) % views.length;
                else if (event.key === "ArrowLeft") next = (i + views.length - 1) % views.length;
                else if (event.key === "Home") next = 0;
                else if (event.key === "End") next = views.length - 1;
                else return;
                event.preventDefault();
                setStage(next as Stage);
                (event.currentTarget.parentElement?.querySelectorAll("button")[next] as HTMLButtonElement | undefined)?.focus();
              }}
            >{v.label}</button>
          ))}
        </div>
        <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${stage}`} tabIndex={0} className="wh-record">
          <div key={stage} className="wh-record-view">
            <div className="wh-record-top"><span>{view.where}</span><span className="wh-state" data-state={stage}>{view.state}</span></div>
            <h3>{view.title}</h3>
            <p className="wh-record-why"><strong>{stage === 2 ? "Answer" : "Reason"}</strong>{view.body}</p>
            <p className="wh-record-foot">{view.foot}</p>
          </div>
        </div>
        <p className="wh-example">Illustrative example, not real usage.</p>
      </div>
    </div>
  );
}
