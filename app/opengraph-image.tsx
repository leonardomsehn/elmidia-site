import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "EL Mídia — Comunicação visual que domina olhares";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Simple OG card. Satori (which powers @vercel/og) only supports a subset of CSS,
 * so gradients use the basic two-stop form and every element has explicit `display`.
 */
export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#04040a",
          backgroundImage:
            "linear-gradient(135deg, #04040a 0%, #0b1230 45%, #40080b 100%)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "70px 80px",
          fontFamily: "Inter, system-ui, sans-serif",
        }}
      >
        {/* Top brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundImage:
                "linear-gradient(135deg, #dd2831 0%, #2563eb 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 30,
              fontWeight: 700,
            }}
          >
            E
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                fontSize: 28,
                fontWeight: 600,
                letterSpacing: -0.5,
                display: "flex",
              }}
            >
              EL Mídia
            </div>
            <div
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,0.55)",
                letterSpacing: 4,
                textTransform: "uppercase",
                display: "flex",
              }}
            >
              Comunicação Visual · Studio
            </div>
          </div>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "8px 18px",
              border: "1px solid rgba(255,255,255,0.18)",
              borderRadius: 999,
              fontSize: 17,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.78)",
            }}
          >
            Líder em Gravataí · 15+ anos no mercado
          </div>
          <div
            style={{
              fontSize: 102,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -3.5,
              display: "flex",
              color: "white",
            }}
          >
            Sua marca,
          </div>
          <div
            style={{
              fontSize: 102,
              fontWeight: 700,
              lineHeight: 1,
              letterSpacing: -3.5,
              display: "flex",
              backgroundImage:
                "linear-gradient(90deg, #ffffff 0%, #ffb8bc 35%, #dd2831 65%, #4d83ff 100%)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            impossível de ignorar.
          </div>
        </div>

        {/* Bottom row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div
              style={{
                display: "flex",
                fontSize: 19,
                color: "rgba(255,255,255,0.7)",
              }}
            >
              Fachadas ACM · Front Light · Outdoor · Comunicação Visual
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 15,
                color: "rgba(255,255,255,0.42)",
              }}
            >
              Gravataí · RS · elmidia.com · 15+ anos no mercado
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 14,
              color: "rgba(255,255,255,0.55)",
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                backgroundColor: "#34d399",
                display: "flex",
              }}
            />
            Atendendo agora
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
