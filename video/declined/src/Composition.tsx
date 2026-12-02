import React from "react";
import { AbsoluteFill, Composition, Sequence, useCurrentFrame } from "remotion";
import { BODY, C, HEAD } from "./theme";
import { Caption, Phone, fadeIn } from "./ui";
import {
  CallScene,
  ChatScene,
  MailScene,
  MapScene,
  NotesScene,
  PhotoScene,
  RewindScene,
  SentScene,
  SheetScene,
  Stamp,
} from "./scenes";

export type Hook = "declined" | "typing" | "zero" | "confession";
type Props = { hook: Hook };

// Timeline (30 fps). One phone stays on screen; only its contents cut.
const T = {
  hook: [0, 60],
  rewind: [60, 25],
  call: [85, 90],
  chat: [175, 60],
  map: [235, 20],
  photo: [255, 20],
  measure: [275, 20],
  notes: [295, 20],
  sheet: [315, 120],
  sent: [435, 55],
  reply: [490, 90],
  erase: [580, 60],
  declined: [640, 35],
  end: [675, 105],
} as const;
export const DURATION = 780;

const clockAt = (f: number) => {
  if (f < 85) return "10:12";
  if (f < 175) return "4:30";
  if (f < 235) return "4:32";
  if (f < 315) return "8:58";
  if (f < 435) return "1:47";
  if (f < 490) return "2:13";
  if (f < 640) return "9:05";
  return "10:12";
};

const SEEN = [
  { from: "sep" as const, text: "Tue 4:32 PM", at: 0 },
  { from: "in" as const, text: "Can I come see the property?", at: 0 },
  { from: "out" as const, text: "Sure, tomorrow 9am", at: 0 },
];
const REPLY = {
  from: "in" as const,
  text: "Looks great. Please send your CSLB license number and insurance.",
  highlight: "CSLB license number",
};
const ERASE = "I don't have a license…";

const HOOK_CAPTION: Record<Hook, React.ReactNode> = {
  declined: (
    <>
      He lost this job
      <br />
      in one text.
    </>
  ),
  typing: null,
  zero: null,
  confession: (
    <>
      “I lost a $98,400 job
      <br />
      in one text message.”
    </>
  ),
};

const HookScreen: React.FC<{ hook: Hook }> = ({ hook }) => {
  if (hook === "typing") {
    return (
      <ChatScene
        keyboard
        msgs={[
          { from: "sep", text: "Fri 9:05 AM", at: 0 },
          { from: "in", text: "What's your CSLB license number?", at: 0 },
        ]}
        composer={(lf) => ERASE.slice(0, 8 + Math.floor(lf / 5))}
      />
    );
  }
  return <MailScene zero={hook === "zero"} />;
};

export const Ad: React.FC<Props> = ({ hook }) => {
  const f = useCurrentFrame();
  const S = (k: keyof typeof T) => ({ from: T[k][0], durationInFrames: T[k][1] });
  const cap = HOOK_CAPTION[hook];
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(900px 600px at 50% 8%, rgba(255,179,0,.22), transparent 70%), radial-gradient(700px 700px at 85% 95%, rgba(255,78,81,.14), transparent 70%)",
        }}
      />
      <Phone clock={clockAt(f)}>
        <Sequence {...S("hook")} name="1 Hook">
          <HookScreen hook={hook} />
        </Sequence>
        <Sequence {...S("rewind")} name="2 Rewind">
          <RewindScene />
        </Sequence>
        <Sequence {...S("call")} name="3 Call">
          <CallScene />
        </Sequence>
        <Sequence {...S("chat")} name="4 Chat">
          <ChatScene
            keyboard
            msgs={[
              { from: "sep", text: "Tue 4:32 PM", at: 0 },
              { from: "in", text: "Can I come see the property?", at: 4 },
              { from: "out", text: "Sure, tomorrow 9am", at: 44 },
            ]}
            composer={(lf) => (lf < 44 ? ERASE_SAFE("Sure, tomorrow 9am", lf, 14) : "")}
          />
        </Sequence>
        <Sequence {...S("map")} name="5a Map">
          <MapScene />
        </Sequence>
        <Sequence {...S("photo")} name="5b Photo">
          <PhotoScene />
        </Sequence>
        <Sequence {...S("measure")} name="5c Measure">
          <PhotoScene measure />
        </Sequence>
        <Sequence {...S("notes")} name="5d Notes">
          <NotesScene />
        </Sequence>
        <Sequence {...S("sheet")} name="6 Sheet">
          <AbsoluteFill style={{ filter: "brightness(.92)" }}>
            <SheetScene />
          </AbsoluteFill>
        </Sequence>
        <Sequence {...S("sent")} name="7 Sent">
          <SentScene />
        </Sequence>
        <Sequence {...S("reply")} name="8 Reply">
          <ChatScene dimOld={3} msgs={[...SEEN, { from: "sep", text: "Fri 9:05 AM", at: 0 }, { ...REPLY, at: 8 }]} />
        </Sequence>
        <Sequence {...S("erase")} name="9 Erase">
          <ChatScene
            keyboard
            dimOld={3}
            msgs={[...SEEN, { from: "sep", text: "Fri 9:05 AM", at: 0 }, { ...REPLY, at: -100 }]}
            composer={(lf) => {
              if (lf < 30) return ERASE_SAFE(ERASE, lf, 26);
              if (lf < 40) return ERASE;
              const keep = Math.max(0, ERASE.length - Math.floor((lf - 40) * 1.6));
              return ERASE.slice(0, keep);
            }}
          />
        </Sequence>
        <Sequence {...S("declined")} name="10 Declined">
          <MailScene reveal shake={false} />
          <Stamp />
        </Sequence>
      </Phone>

      {/* Overlay captions: static, inside the safe band, never repeat on-screen text */}
      {cap ? (
        <Sequence {...S("hook")} name="Cap hook">
          <Caption text={cap} size={hook === "confession" ? 58 : 66} />
        </Sequence>
      ) : null}
      <Sequence {...S("rewind")} name="Cap rewind">
        <Caption text="3 days earlier" size={80} />
      </Sequence>
      <Sequence from={T.map[0]} durationInFrames={80} name="Cap measured">
        <Caption text="Measured everything." size={60} />
      </Sequence>
      <Sequence {...S("sheet")} name="Cap night">
        <Caption text="1:47 AM" size={88} />
      </Sequence>
      <Sequence {...S("sent")} name="Cap sent">
        <Caption text="Sent. 2:13 AM" size={80} />
      </Sequence>

      <Sequence {...S("end")} name="11 End card" style={{ zIndex: 10 }}>
        <EndCard />
      </Sequence>
    </AbsoluteFill>
  );
};

const ERASE_SAFE = (t: string, f: number, cps: number) =>
  t.slice(0, Math.max(0, Math.min(t.length, Math.floor((f * cps) / 30))));

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const line = { fontFamily: HEAD, fontWeight: 800, fontSize: 84, lineHeight: 1.04, color: C.white } as const;
  const heatText = {
    background: C.heat,
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
  } as const;
  const cta = fadeIn(f, 36, 6);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <AbsoluteFill
        style={{ background: "radial-gradient(900px 700px at 50% 30%, rgba(255,179,0,.16), transparent 70%)" }}
      />
      <div style={{ position: "absolute", top: 250, left: 180, width: 720, textAlign: "center", opacity: fadeIn(f, 0, 5) }}>
        <div style={line}>The estimate</div>
        <div style={line}>was perfect.</div>
        <div style={{ ...line, ...heatText, marginTop: 18 }}>The license</div>
        <div style={{ ...line, ...heatText }}>wasn&apos;t there.</div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 760,
          left: 180,
          width: 720,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          opacity: cta,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 22,
              background: C.heat,
              color: C.bg,
              fontFamily: HEAD,
              fontWeight: 900,
              fontSize: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            L
          </div>
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 84, color: C.white, letterSpacing: 1 }}>LICENA</div>
        </div>
        <div style={{ fontFamily: BODY, fontWeight: 600, fontSize: 48, color: C.white, marginTop: 50, textAlign: "center", lineHeight: 1.2 }}>
          Practice the CSLB exam free
        </div>
        <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 92, color: C.gold, marginTop: 10 }}>licena.us</div>
        <div
          style={{
            marginTop: 30,
            fontFamily: BODY,
            fontWeight: 600,
            fontSize: 42,
            color: C.white,
            border: `3px solid ${C.amber}`,
            borderRadius: 60,
            padding: "12px 36px",
          }}
        >
          3 days free · no card
        </div>
        <div style={{ marginTop: 40, fontFamily: BODY, fontSize: 28, color: C.steel, textAlign: "center" }}>
          Independent practice tool. Not affiliated with CSLB.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 4:5 feed cut: same master, cropped to the safe band (no platform UI overlays in feed).
const Feed45: React.FC<Props> = (p) => (
  <AbsoluteFill style={{ background: C.bg, overflow: "hidden" }}>
    <AbsoluteFill style={{ top: -200, height: 1920 }}>
      <Ad {...p} />
    </AbsoluteFill>
  </AbsoluteFill>
);

export const MyComposition = () => {
  const common = { durationInFrames: DURATION, fps: 30, width: 1080 } as const;
  return (
    <>
      <Composition id="Declined-9x16" component={Ad} {...common} height={1920} defaultProps={{ hook: "declined" as Hook }} />
      <Composition id="Declined-4x5" component={Feed45} {...common} height={1350} defaultProps={{ hook: "declined" as Hook }} />
    </>
  );
};
