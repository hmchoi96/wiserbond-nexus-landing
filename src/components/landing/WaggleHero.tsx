"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import HostIcon from "./HostIcon";

const views = [
  { label: "Save", status: "Draft", context: "Saved from ChatGPT" },
  { label: "Review", status: "Reviewed", context: "Reviewed in Wibee" },
  { label: "Continue", status: "Reviewed", context: "Opened in Claude Code" },
] as const;

export default function WaggleHero() {
  const [stage, setStage] = useState(0);
  const id = useId();
  const view = views[stage];

  return (
    <div className="wh-plate">
      <div className="wh-orbit" aria-hidden="true" />
      <div className="wh-route">
        <span><HostIcon icon="chatgpt" size={20} /> ChatGPT</span>
        <ArrowRight size={16} aria-hidden="true" />
        <span className="sr-only">to</span>
        <span><HostIcon icon="claude" size={20} /> Claude Code</span>
      </div>
      <div className="wh-tabs" role="tablist" aria-label="Follow one decision between apps">
        {views.map((step, i) => (
          <button
            key={step.label}
            type="button"
            role="tab"
            id={`${id}-tab-${i}`}
            aria-selected={i === stage}
            aria-controls={`${id}-panel`}
            tabIndex={i === stage ? 0 : -1}
            onClick={() => setStage(i)}
            onKeyDown={(event) => {
              const last = views.length - 1;
              let next: number;
              switch (event.key) {
                case "ArrowRight": next = i === last ? 0 : i + 1; break;
                case "ArrowLeft": next = i === 0 ? last : i - 1; break;
                case "Home": next = 0; break;
                case "End": next = last; break;
                default: return;
              }
              event.preventDefault();
              setStage(next);
              event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
            }}
          >
            {step.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${stage}`} tabIndex={0} className="wh-record">
        <div className="wh-record-top">
          <span><Image src="/brand/wibee-logo.svg" alt="" width={22} height={22} unoptimized /> Example record</span>
          <span className="wh-state" data-reviewed={stage !== 0}>{view.status}</span>
        </div>
        <h2>Run the pilot in the browser.</h2>
        <p>Test the workflow before building for mobile.</p>
        <p className="wh-record-context">{view.context}</p>
      </div>
    </div>
  );
}
