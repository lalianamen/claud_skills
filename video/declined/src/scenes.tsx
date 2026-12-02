import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BODY, C, HEAD, MONO, SCREEN_W, typed } from "./theme";
import { Avatar, Cursor, Keyboard, PhoneGlyph, fadeIn } from "./ui";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const TOP = 96; // first content line under the status bar

// ---------- 1 / 10. Declined email ----------
export const MailScene: React.FC<{
  reveal?: boolean;
  zero?: boolean;
  shake?: boolean;
}> = ({ reveal = false, zero = false, shake = true }) => {
  const f = useCurrentFrame();
  const dx = shake ? Math.sin(f * 2.2) * interpolate(f, [4, 16], [10, 0], clamp) * (f >= 4 ? 1 : 0) : 0;
  return (
    <AbsoluteFill style={{ background: C.screen, padding: `${TOP}px 44px 0`, fontFamily: BODY, color: C.white }}>
      <div style={{ color: C.amber, fontSize: 32, fontWeight: 500 }}>‹ Inbox</div>
      <div style={{ display: "flex", alignItems: "center", gap: 22, marginTop: 30 }}>
        <Avatar size={78} initials="MT" />
        <div>
          <div style={{ fontSize: 36, fontWeight: 600 }}>Mark T.</div>
          <div style={{ fontSize: 26, color: C.steel }}>to me · 10:12 AM</div>
        </div>
      </div>
      <div style={{ fontSize: 34, fontWeight: 600, marginTop: 30, lineHeight: 1.25 }}>
        Re: Estimate #1047 · Kitchen + 2 baths
      </div>
      <div
        style={{
          marginTop: 30,
          borderRadius: 30,
          background: C.bad,
          padding: "34px 36px 30px",
          transform: `translateX(${dx}px)`,
          boxShadow: "0 18px 60px rgba(255,78,81,.35)",
        }}
      >
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 50, letterSpacing: 1 }}>ESTIMATE DECLINED</div>
        {zero ? (
          <div style={{ fontFamily: HEAD, fontWeight: 900, lineHeight: 1.02, marginTop: 6 }}>
            <div style={{ fontSize: 84, textDecoration: "line-through", textDecorationThickness: 8, opacity: 0.75 }}>$98,400</div>
            <div style={{ fontSize: 124 }}>→ $0</div>
          </div>
        ) : (
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 124, lineHeight: 1.05, marginTop: 6 }}>$98,400</div>
        )}
      </div>
      <div style={{ marginTop: 36, fontSize: 34, lineHeight: 1.4, color: "#D9DCEB" }}>
        Thanks for the detailed estimate. We went with another contractor.
      </div>
      <div style={{ marginTop: 22, fontSize: 34, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <span style={{ fontWeight: 700 }}>Reason:</span>
        {reveal ? (
          <span style={{ fontWeight: 700, color: C.white, background: "rgba(255,78,81,.28)", padding: "2px 10px", borderRadius: 8 }}>
            no CSLB license number
          </span>
        ) : (
          <>
            <span style={{ width: 150, height: 30, borderRadius: 8, background: "#3A3F5E" }} />
            <span style={{ width: 210, height: 30, borderRadius: 8, background: "#3A3F5E" }} />
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

export const Stamp: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 12, stiffness: 220 } });
  const scale = interpolate(s, [0, 1], [2.4, 1]);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "flex-start", paddingTop: 400 }}>
      <div
        style={{
          transform: `rotate(-9deg) scale(${scale})`,
          opacity: interpolate(f, [0, 3], [0, 1], clamp),
          border: `12px solid ${C.bad}`,
          borderRadius: 22,
          padding: "10px 40px",
          color: C.bad,
          background: "rgba(5,6,15,.82)",
          fontFamily: HEAD,
          fontWeight: 900,
          fontSize: 100,
          letterSpacing: 3,
        }}
      >
        DECLINED
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2. Rewind ----------
export const RewindScene: React.FC = () => {
  const f = useCurrentFrame();
  const y = Math.sin(f * 1.3) * 60 + f * 22;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `translateY(${y}px)`, filter: "blur(7px) saturate(.3) brightness(.6)" }}>
        <MailScene shake={false} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          background: "repeating-linear-gradient(0deg, rgba(255,255,255,.05) 0 3px, transparent 3px 14px)",
        }}
      />
      <AbsoluteFill style={{ alignItems: "center", paddingTop: 360 }}>
        <svg width={260} height={160} viewBox="0 0 260 160">
          <polygon points="130,0 130,160 0,80" fill="#fff" />
          <polygon points="260,0 260,160 130,80" fill="#fff" />
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- 3. Incoming call with live captions ----------
export const CallScene: React.FC = () => {
  const f = useCurrentFrame();
  const accepted = f >= 18;
  const secs = accepted ? Math.floor((f - 18) / 30) + 1 : 0;
  const lines: [number, string][] = [
    [22, "“You were recommended as one of the best.”"],
    [50, "“Kitchen, two baths. Full remodel.”"],
  ];
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(180deg,#1A2050 0%,#0B0E22 70%)",
        fontFamily: BODY,
        color: C.white,
        alignItems: "center",
        paddingTop: 150,
      }}
    >
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 60 }}>Unknown caller</div>
      <div style={{ fontSize: 36, color: C.steel, marginTop: 8 }}>
        {accepted ? `Pasadena, CA · 00:0${secs}` : "Pasadena, CA"}
      </div>
      {!accepted ? (
        <div style={{ position: "absolute", top: 760, display: "flex", gap: 230 }}>
          <CallBtn color={C.bad} label="Decline" rotate={135} />
          <CallBtn color="#34C759" label="Accept" pulse={f} tapped={f >= 12} />
        </div>
      ) : (
        <>
          <div
            style={{
              marginTop: 60,
              width: SCREEN_W - 88,
              minHeight: 360,
              borderRadius: 34,
              background: "rgba(255,255,255,.08)",
              padding: "28px 34px",
            }}
          >
            <div style={{ fontSize: 24, color: C.steel, letterSpacing: 1.5, fontWeight: 600 }}>LIVE CAPTIONS</div>
            {lines.map(([at, t]) => (
              <div
                key={t}
                style={{
                  fontSize: 46,
                  fontWeight: 600,
                  lineHeight: 1.25,
                  marginTop: 20,
                  opacity: f >= at ? 1 : 0,
                }}
              >
                {typed(t, f, at, 55)}
              </div>
            ))}
          </div>
          <div style={{ position: "absolute", top: 820 }}>
            <CallBtn color={C.bad} label="End" rotate={135} />
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

const CallBtn: React.FC<{ color: string; label: string; rotate?: number; pulse?: number; tapped?: boolean }> = ({
  color,
  label,
  rotate = 0,
  pulse,
  tapped,
}) => {
  const s = pulse !== undefined ? 1 + Math.sin(pulse * 0.5) * 0.05 : 1;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
      <div
        style={{
          width: 140,
          height: 140,
          borderRadius: 140,
          background: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${tapped ? 0.88 : s})`,
          boxShadow: tapped ? "0 0 0 18px rgba(52,199,89,.3)" : "none",
        }}
      >
        <PhoneGlyph size={68} rotate={rotate} />
      </div>
      <div style={{ fontFamily: BODY, fontSize: 28, color: C.white }}>{label}</div>
    </div>
  );
};

// ---------- 4 / 8 / 9. Chat thread ----------
type Msg = { from: "in" | "out" | "sep"; text: string; at: number; highlight?: string };

export const ChatScene: React.FC<{ msgs: Msg[]; composer?: (f: number) => string; keyboard?: boolean; dimOld?: number }> = ({
  msgs,
  composer,
  keyboard = false,
  dimOld = 0,
}) => {
  const f = useCurrentFrame();
  const draft = composer ? composer(f) : "";
  return (
    <AbsoluteFill style={{ background: C.screen, fontFamily: BODY, color: C.white }}>
      <div
        style={{
          paddingTop: TOP - 6,
          height: 210,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          borderBottom: "1px solid #23263D",
          background: "#0C0E1C",
        }}
      >
        <Avatar size={70} initials="MT" />
        <div style={{ fontSize: 28, marginTop: 8, fontWeight: 500 }}>Mark T. ›</div>
      </div>
      <div style={{ padding: "24px 36px", display: "flex", flexDirection: "column", gap: 16 }}>
        {msgs
          .filter((m) => f >= m.at)
          .map((m, i) => {
            const pop = interpolate(f, [m.at, m.at + 5], [0.85, 1], clamp);
            const old = i < dimOld;
            if (m.from === "sep")
              return (
                <div key={i} style={{ textAlign: "center", color: C.steel, fontSize: 24, margin: "6px 0" }}>
                  {m.text}
                </div>
              );
            const out = m.from === "out";
            return (
              <div
                key={i}
                style={{
                  alignSelf: out ? "flex-end" : "flex-start",
                  maxWidth: 560,
                  padding: "20px 30px",
                  borderRadius: 40,
                  fontSize: 40,
                  lineHeight: 1.3,
                  background: out ? C.amber : "#2A2F52",
                  color: out ? C.bg : C.white,
                  fontWeight: out ? 600 : 500,
                  transform: `scale(${pop})`,
                  transformOrigin: out ? "right bottom" : "left bottom",
                  opacity: old ? 0.45 : 1,
                }}
              >
                {m.highlight ? <Highlighted text={m.text} hl={m.highlight} start={m.at + 14} /> : m.text}
              </div>
            );
          })}
      </div>
      <div
        style={{
          position: "absolute",
          top: 870,
          left: 30,
          right: 30,
          minHeight: 88,
          borderRadius: 44,
          border: "2px solid #3A3F5E",
          padding: "16px 30px",
          fontSize: 40,
          color: draft ? C.white : "#6D7290",
          display: "flex",
          alignItems: "center",
        }}
      >
        {draft || "Text message"}
        {composer && draft !== undefined && keyboard ? <Cursor /> : null}
      </div>
      {keyboard ? <Keyboard top={990} /> : null}
    </AbsoluteFill>
  );
};

const Highlighted: React.FC<{ text: string; hl: string; start: number }> = ({ text, hl, start }) => {
  const f = useCurrentFrame();
  const i = text.indexOf(hl);
  const w = interpolate(f, [start, start + 10], [0, 100], clamp);
  return (
    <>
      {text.slice(0, i)}
      <span style={{ position: "relative", fontWeight: 700, color: C.white }}>
        <span
          style={{
            position: "absolute",
            left: -6,
            top: 4,
            bottom: 2,
            width: `calc(${w}% + 12px)`,
            background: "rgba(255,78,81,.55)",
            borderRadius: 8,
            zIndex: 0,
          }}
        />
        <span style={{ position: "relative" }}>{hl}</span>
      </span>
      {text.slice(i + hl.length)}
    </>
  );
};

// ---------- 5. Montage ----------
const Kitchen: React.FC<{ measure?: number }> = ({ measure }) => (
  <svg width={SCREEN_W} height={600} viewBox="0 0 748 600">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#E9E2D6" />
        <stop offset="1" stopColor="#CFC6B8" />
      </linearGradient>
    </defs>
    <rect width="748" height="600" fill="url(#wall)" />
    <rect x="260" y="70" width="230" height="170" fill="#BFD8EA" stroke="#fff" strokeWidth="10" />
    <line x1="375" y1="70" x2="375" y2="240" stroke="#fff" strokeWidth="6" />
    <rect x="30" y="60" width="200" height="170" fill="#8A6A4F" />
    <rect x="520" y="60" width="200" height="170" fill="#8A6A4F" />
    <line x1="130" y1="60" x2="130" y2="230" stroke="#6E523C" strokeWidth="4" />
    <line x1="620" y1="60" x2="620" y2="230" stroke="#6E523C" strokeWidth="4" />
    <rect x="0" y="360" width="748" height="26" fill="#5A5F6B" />
    <rect x="0" y="386" width="748" height="214" fill="#8A6A4F" />
    {[0, 1, 2, 3, 4].map((i) => (
      <line key={i} x1={150 * i + 150} y1="386" x2={150 * i + 150} y2="600" stroke="#6E523C" strokeWidth="4" />
    ))}
    <rect x="300" y="340" width="150" height="24" rx="6" fill="#9AA3AE" />
    <path d="M375 340 v-50 h30" stroke="#9AA3AE" strokeWidth="10" fill="none" />
    {measure !== undefined ? (
      <g>
        <line x1="40" y1="330" x2={40 + 668 * measure} y2="330" stroke={C.gold} strokeWidth="8" />
        <circle cx="40" cy="330" r="14" fill={C.gold} />
        <circle cx={40 + 668 * measure} cy="330" r="14" fill={C.gold} />
      </g>
    ) : null}
  </svg>
);

export const MapScene: React.FC = () => {
  const f = useCurrentFrame();
  const dash = interpolate(f, [0, 14], [1200, 0], clamp);
  return (
    <AbsoluteFill style={{ background: "#1B2133", fontFamily: BODY, color: C.white }}>
      <svg width={SCREEN_W} height={1100} style={{ position: "absolute", top: 0 }}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={`h${i}`} x1="0" y1={180 + i * 130} x2={SCREEN_W} y2={150 + i * 140} stroke="#2C3550" strokeWidth="22" />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={`v${i}`} x1={80 + i * 170} y1="0" x2={40 + i * 180} y2="1100" stroke="#2C3550" strokeWidth="22" />
        ))}
        <path
          d="M200 1000 L215 640 L560 600 L590 330"
          stroke={C.amber}
          strokeWidth="20"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1200"
          strokeDashoffset={dash}
        />
        <circle cx="590" cy="330" r="26" fill={C.bad} stroke="#fff" strokeWidth="6" />
      </svg>
      <div
        style={{
          position: "absolute",
          top: TOP,
          left: 30,
          right: 30,
          borderRadius: 30,
          background: "#14532D",
          padding: "26px 32px",
          fontSize: 44,
          fontWeight: 700,
        }}
      >
        ↱ Turn right in 400 ft
      </div>
      <div
        style={{
          position: "absolute",
          top: 800,
          left: 30,
          right: 30,
          borderRadius: 30,
          background: C.card,
          padding: "24px 32px",
          fontSize: 38,
          fontWeight: 600,
        }}
      >
        Arrive 8:56 AM · 1.2 mi
      </div>
    </AbsoluteFill>
  );
};

export const PhotoScene: React.FC<{ measure?: boolean }> = ({ measure = false }) => {
  const f = useCurrentFrame();
  const m = measure ? interpolate(f, [0, 14], [0, 1], clamp) : undefined;
  return (
    <AbsoluteFill style={{ background: "#000", fontFamily: BODY, color: C.white }}>
      <div style={{ position: "absolute", top: TOP + 10, width: "100%", textAlign: "center", fontSize: 30, color: C.steel }}>
        {measure ? "Measure" : "Kitchen · 8:58 AM"}
      </div>
      <div style={{ position: "absolute", top: 190 }}>
        <Kitchen measure={m} />
      </div>
      {measure ? (
        <div
          style={{
            position: "absolute",
            top: 820,
            width: "100%",
            display: "flex",
            justifyContent: "center",
            opacity: fadeIn(f, 10, 4),
          }}
        >
          <div style={{ background: C.gold, color: C.bg, fontFamily: HEAD, fontWeight: 900, fontSize: 64, padding: "10px 40px", borderRadius: 60 }}>
            11′ 4″
          </div>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

export const NotesScene: React.FC = () => {
  const f = useCurrentFrame();
  const rows = ["Kitchen  11′4″ × 14′2″", "Bath 1  5′ × 8′", "Bath 2  6′ × 9′6″", "Ceiling  8′6″"];
  return (
    <AbsoluteFill style={{ background: "#141414", padding: `${TOP + 20}px 48px`, fontFamily: BODY, color: C.white }}>
      <div style={{ color: C.gold, fontSize: 30, fontWeight: 600 }}>‹ Notes</div>
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 56, marginTop: 26 }}>Pasadena remodel</div>
      {rows.map((r, i) => (
        <div key={r} style={{ fontSize: 44, marginTop: 26, opacity: f >= i * 4 ? 1 : 0 }}>
          {r}
        </div>
      ))}
    </AbsoluteFill>
  );
};

// ---------- 6. Spreadsheet at night ----------
const ITEMS: [string, number][] = [
  ["Demo & haul-off", 6200],
  ["Lumber & framing", 9800],
  ["Cabinets & counters", 24500],
  ["Tile", 11900],
  ["Plumbing", 14600],
  ["Electrical", 7800],
  ["Labor", 23600],
];
const money = (n: number) => "$" + Math.round(n).toLocaleString("en-US");

export const SheetScene: React.FC = () => {
  const f = useCurrentFrame();
  const step = 9;
  const start = 8;
  let total = 0;
  ITEMS.forEach(([, v], i) => {
    const t0 = start + i * step;
    total += v * interpolate(f, [t0, t0 + step], [0, 1], clamp);
  });
  const done = f >= start + ITEMS.length * step;
  const glow = done ? 0.5 + 0.5 * Math.sin((f - 70) * 0.25) : 0;
  return (
    <AbsoluteFill style={{ background: "#0A0C18", fontFamily: BODY, color: C.white }}>
      <div style={{ padding: `${TOP + 4}px 36px 0`, display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 54, height: 54, borderRadius: 12, background: "#1E7A46", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 28 }}>
          ▦
        </div>
        <div style={{ fontSize: 34, fontWeight: 600 }}>Estimate_Pasadena</div>
      </div>
      <div style={{ margin: "26px 24px 0", border: "2px solid #262A44", borderRadius: 18, overflow: "hidden" }}>
        <Row a="Item" b="Cost" head />
        {ITEMS.map(([k, v], i) => (
          <div key={k} style={{ opacity: f >= start + i * step ? 1 : 0 }}>
            <Row a={k} b={money(v)} />
          </div>
        ))}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 28px",
            background: `rgba(255,193,0,${0.14 + glow * 0.12})`,
            borderTop: `3px solid ${C.gold}`,
          }}
        >
          <span style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 44 }}>TOTAL</span>
          <span style={{ fontFamily: MONO, fontWeight: 600, fontSize: 68, color: C.gold }}>{money(total)}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Row: React.FC<{ a: string; b: string; head?: boolean }> = ({ a, b, head }) => (
  <div
    style={{
      display: "flex",
      justifyContent: "space-between",
      padding: "0 28px",
      height: 72,
      alignItems: "center",
      borderBottom: "1px solid #262A44",
      background: head ? "#171A2E" : "transparent",
      fontSize: head ? 28 : 36,
      color: head ? C.steel : C.white,
      fontWeight: head ? 600 : 500,
    }}
  >
    <span>{a}</span>
    <span style={{ fontFamily: head ? BODY : MONO }}>{b}</span>
  </div>
);

// ---------- 7. Sent ----------
export const SentScene: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const out = interpolate(f, [12, 22], [0, -1200], clamp);
  const check = spring({ frame: f - 22, fps, config: { damping: 11 } });
  return (
    <AbsoluteFill style={{ background: C.screen, fontFamily: BODY, color: C.white }}>
      <AbsoluteFill style={{ transform: `translateY(${out}px)`, padding: `${TOP + 4}px 40px 0` }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 40, fontWeight: 700 }}>New Message</span>
          <div
            style={{
              width: 80,
              height: 80,
              borderRadius: 80,
              background: C.amber,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: C.bg,
              fontSize: 46,
              fontWeight: 900,
              transform: `scale(${f >= 8 && f < 13 ? 0.85 : 1})`,
            }}
          >
            ↑
          </div>
        </div>
        <div style={{ fontSize: 32, color: C.steel, marginTop: 30, paddingBottom: 18, borderBottom: "1px solid #23263D" }}>
          To: <span style={{ color: C.white }}>Mark T.</span>
        </div>
        <div style={{ fontSize: 32, marginTop: 18, paddingBottom: 18, borderBottom: "1px solid #23263D" }}>
          Estimate #1047 · Kitchen + 2 baths
        </div>
        <div style={{ marginTop: 34, display: "flex", gap: 22, alignItems: "center", background: C.card, borderRadius: 24, padding: 26 }}>
          <div style={{ width: 80, height: 100, borderRadius: 10, background: C.bad, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 24 }}>
            PDF
          </div>
          <div>
            <div style={{ fontSize: 34, fontWeight: 600 }}>Estimate_1047.pdf</div>
            <div style={{ fontSize: 30, color: C.gold, fontFamily: MONO, fontWeight: 600 }}>Total $98,400</div>
          </div>
        </div>
      </AbsoluteFill>
      {f >= 22 ? (
        <AbsoluteFill style={{ alignItems: "center", paddingTop: 300 }}>
          <div
            style={{
              width: 220,
              height: 220,
              borderRadius: 220,
              background: C.ok,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `scale(${check})`,
            }}
          >
            <svg width="120" height="120" viewBox="0 0 24 24">
              <path d="M4 12.5l5 5L20 6.5" stroke={C.bg} strokeWidth="3.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 56, marginTop: 36, opacity: fadeIn(f, 26, 4) }}>Sent</div>
        </AbsoluteFill>
      ) : null}
    </AbsoluteFill>
  );
};
