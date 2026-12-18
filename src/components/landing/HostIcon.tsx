import Image from "next/image";
import { Terminal } from "lucide-react";

export type HostIconName = "chatgpt" | "claude" | "cursor";

/**
 * Official host mark, unmodified. Claude and Claude Code share Anthropic's mark,
 * so the coding agent gets a small terminal badge beside it rather than an edited logo.
 */
export default function HostIcon({ icon, size, terminal = false }: { icon: HostIconName; size: number; terminal?: boolean }) {
  return (
    <span className="wibee-host-icon" style={{ width: size, height: size }}>
      <Image src={`/brand/hosts/${icon}.svg`} alt="" width={size} height={size} unoptimized />
      {terminal && (
        <span className="wibee-host-badge" aria-hidden="true">
          <Terminal size={Math.max(9, Math.round(size * 0.36))} strokeWidth={2.5} />
        </span>
      )}
    </span>
  );
}
