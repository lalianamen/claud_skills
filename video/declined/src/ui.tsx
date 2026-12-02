import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { BODY, C, HEAD, PHONE, SCREEN_W } from "./theme";

export const Phone: React.FC<{ clock: string; children: React.ReactNode }> = ({
  clock,
  children,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        left: PHONE.x,
        top: PHONE.y,
        width: PHONE.w,
        height: PHONE.h,
        borderRadius: 96,
        zIndex: 0,
        background: "#1B1F36",
        padding: PHONE.bezel,
        boxShadow: "0 40px 120px rgba(0,0,0,.6), 0 0 0 2px #2E3456",
      }}
    >
      <div
        style={{
          position: "relative",
          width: SCREEN_W,
          height: PHONE.h - PHONE.bezel * 2,
          borderRadius: 82,
          overflow: "hidden",
          background: C.screen,
        }}
      >
        {children}
        <StatusBar clock={clock} />
      </div>
    </div>
  );
};

const StatusBar: React.FC<{ clock: string }> = ({ clock }) => (
  <div
    style={{
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: 76,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "8px 64px 0",
      fontFamily: BODY,
      fontWeight: 600,
      fontSize: 30,
      color: C.white,
      zIndex: 50,
    }}
  >
    <span>{clock}</span>
    <div
      style={{
        position: "absolute",
        left: SCREEN_W / 2 - 100,
        top: 16,
        width: 200,
        height: 54,
        borderRadius: 30,
        background: "#000",
      }}
    />
    <div style={{ display: "flex", alignItems: "flex-end", gap: 5 }}>
      {[12, 17, 22, 27].map((h) => (
        <div key={h} style={{ width: 7, height: h, borderRadius: 2, background: C.white }} />
      ))}
      <div
        style={{
          marginLeft: 12,
          width: 48,
          height: 24,
          borderRadius: 7,
          border: "2px solid rgba(255,255,255,.6)",
          padding: 2,
          alignSelf: "center",
        }}
      >
        <div style={{ width: "70%", height: "100%", borderRadius: 4, background: C.white }} />
      </div>
    </div>
  </div>
);

// Static overlay caption above the phone (classic white fill + black stroke).
export const Caption: React.FC<{ text: React.ReactNode; size?: number }> = ({ text, size = 64 }) => (
  <AbsoluteFill>
    <div
      style={{
        position: "absolute",
        left: 180,
        width: 720,
        top: 230,
        height: 190,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        fontFamily: HEAD,
        fontWeight: 800,
        fontSize: size,
        lineHeight: 1.08,
        color: C.white,
        paintOrder: "stroke fill",
        WebkitTextStroke: "10px #000",
        textShadow: "0 4px 18px rgba(0,0,0,.45)",
      }}
    >
      {text}
    </div>
  </AbsoluteFill>
);

export const Avatar: React.FC<{ size: number; initials: string }> = ({ size, initials }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: size,
      background: "linear-gradient(160deg,#3A4275,#202750)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: C.white,
      fontFamily: BODY,
      fontWeight: 600,
      fontSize: size * 0.38,
      flexShrink: 0,
    }}
  >
    {initials}
  </div>
);

export const Cursor: React.FC = () => {
  const f = useCurrentFrame();
  const on = Math.floor(f / 8) % 2 === 0;
  return (
    <span
      style={{
        display: "inline-block",
        width: 4,
        height: 44,
        marginLeft: 3,
        verticalAlign: "middle",
        background: on ? C.amber : "transparent",
      }}
    />
  );
};

export const Keyboard: React.FC<{ top: number }> = ({ top }) => {
  const rows = ["qwertyuiop", "asdfghjkl", "zxcvbnm"];
  return (
    <div
      style={{
        position: "absolute",
        top,
        left: 0,
        right: 0,
        bottom: 0,
        background: "#16182A",
        padding: "22px 10px",
        display: "flex",
        flexDirection: "column",
        gap: 18,
      }}
    >
      {rows.map((r, i) => (
        <div key={r} style={{ display: "flex", justifyContent: "center", gap: 10 }}>
          {r.split("").map((k) => (
            <div
              key={k}
              style={{
                width: 62,
                height: 86,
                borderRadius: 10,
                background: "#383B52",
                color: C.white,
                fontFamily: BODY,
                fontSize: 36,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                marginLeft: i === 2 && k === "z" ? 70 : 0,
              }}
            >
              {k}
            </div>
          ))}
        </div>
      ))}
      <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
        <div style={{ width: 400, height: 86, borderRadius: 10, background: "#383B52" }} />
      </div>
    </div>
  );
};

export const PhoneGlyph: React.FC<{ size: number; rotate?: number }> = ({ size, rotate = 0 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{ transform: `rotate(${rotate}deg)` }}>
    <path
      fill="#fff"
      d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"
    />
  </svg>
);

export const fadeIn = (f: number, start: number, len = 6) =>
  interpolate(f, [start, start + len], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
