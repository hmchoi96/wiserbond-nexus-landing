import Image from "next/image";
import { ArrowDown, Check, FileCode2 } from "lucide-react";
import HostIcon from "./HostIcon";

export default function HandoffExample() {
  return (
    <figure className="wh-handoff">
      <figcaption>Example · Building a waitlist</figcaption>
      <div className="wh-handoff-source">
        <div className="wh-handoff-app"><HostIcon icon="chatgpt" size={21} /> ChatGPT</div>
        <p>“Save this to Wibee. The waitlist should ask for <mark>email only</mark> so it’s quick to join.”</p>
      </div>

      <div className="wh-handoff-bridge">
        <ArrowDown size={16} aria-hidden="true" />
        <span><Image src="/brand/wibee-logo.svg" alt="" width={19} height={19} unoptimized /> Decision saved to Wibee</span>
        <ArrowDown size={16} aria-hidden="true" />
      </div>

      <div className="wh-handoff-destination">
        <div className="wh-handoff-app"><HostIcon icon="claude" size={21} /> Claude Code</div>
        <p>“Build the waitlist we planned. Check Wibee first.”</p>
        <div className="wh-handoff-result">
          <p>Plan found in Wibee. The form only needs an email.</p>
          <div className="wh-handoff-done">
            <span className="wh-handoff-file"><FileCode2 size={15} aria-hidden="true" /><code>waitlist-form.tsx</code></span>
            <ul>
              <li><Check size={15} aria-hidden="true" />Built with one email field</li>
              <li><Check size={15} aria-hidden="true" />No name or company fields</li>
            </ul>
          </div>
        </div>
      </div>
    </figure>
  );
}
