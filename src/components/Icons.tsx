import {
  Flame, Zap, Sparkles, FileText,
  Smartphone, Cookie, Tv, Gamepad2, Footprints, Moon, Pizza, Film,
  Gift, Star, Anchor,
} from "lucide-react";
import type { Priority } from "../types";
import { PRI } from "../constants";

/* ── Logo ─────────────────────────────────────────────────────────────────
   Negative-space concept: a horizontal "tether line" slices through the word
   at the crossbar height of both t's, like an ocean horizon.                */

export const TetherLogo = () => (
  <div style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
    <span className="tether-logo-text">tether</span>
    <div className="tether-logo-line" />
    <div className="tether-logo-thread" />
  </div>
);

/* ── Reward Icon Mapper ───────────────────────────────────────────────── */

const ICON_MAP: Record<string, React.ComponentType<any>> = {
  smartphone: Smartphone, cookie: Cookie, tv: Tv, gamepad: Gamepad2,
  footprints: Footprints, moon: Moon, pizza: Pizza, film: Film,
  gift: Gift, star: Star, anchor: Anchor, sparkles: Sparkles,
};

export const RIcon = ({ name, size = 20 }: { name: string; size?: number }) => {
  const C = ICON_MAP[name] || Gift;
  return <C size={size} />;
};

/* ── Priority Icon ────────────────────────────────────────────────────── */

export const PIco = ({ p, size = 14 }: { p: Priority; size?: number }) => {
  const c = PRI[p].color;
  if (p === "big")    return <Flame    size={size} color={c} strokeWidth={2.2} />;
  if (p === "medium") return <Zap      size={size} color={c} strokeWidth={2.2} />;
  if (p === "small")  return <Sparkles size={size} color={c} strokeWidth={2.2} />;
  return <FileText size={size} color={c} strokeWidth={2.2} />;
};
