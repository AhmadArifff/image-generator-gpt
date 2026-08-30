import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const command = searchParams.get("cmd") || "/explodedview";
    const title = searchParams.get("title") || "AI Image Prompt Showcase";
    const category = searchParams.get("cat") || "Technical & 3D";

    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            justifyContent: "space-between",
            backgroundColor: "#090D16",
            backgroundImage: "radial-gradient(circle at 25px 25px, #1E293B 2%, transparent 0%), radial-gradient(circle at 75px 75px, #0F172A 2%, transparent 0%)",
            backgroundSize: "100px 100px",
            padding: "60px 80px",
            fontFamily: "sans-serif",
            color: "#F8FAFC",
            border: "16px solid #0F172A",
          }}
        >
          {/* Top Branding */}
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "14px",
                background: "linear-gradient(135deg, #06B6D4, #6366F1)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                color: "#FFFFFF",
                fontWeight: "bold",
              }}
            >
              ✦
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "28px", fontWeight: "bold", letterSpacing: "-0.5px" }}>
                gptcommand
              </span>
              <span style={{ fontSize: "16px", color: "#94A3B8" }}>
                AI Image Prompt Studio & Comparison
              </span>
            </div>
          </div>

          {/* Center Command Title & Tag */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "900px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span
                style={{
                  backgroundColor: "rgba(6, 182, 212, 0.15)",
                  color: "#06B6D4",
                  border: "2px solid rgba(6, 182, 212, 0.4)",
                  padding: "6px 18px",
                  borderRadius: "12px",
                  fontSize: "26px",
                  fontFamily: "monospace",
                  fontWeight: "bold",
                }}
              >
                {command}
              </span>
              <span
                style={{
                  backgroundColor: "#1E293B",
                  color: "#94A3B8",
                  padding: "6px 16px",
                  borderRadius: "12px",
                  fontSize: "20px",
                }}
              >
                {category}
              </span>
            </div>

            <h1
              style={{
                fontSize: "52px",
                fontWeight: "900",
                lineHeight: "1.15",
                color: "#FFFFFF",
                letterSpacing: "-1px",
              }}
            >
              {title}
            </h1>
          </div>

          {/* Bottom Footer */}
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderTop: "2px solid rgba(255, 255, 255, 0.1)",
              paddingTop: "24px",
            }}
          >
            <span style={{ fontSize: "20px", color: "#64748B" }}>
              Interactive Before/After Showcase • 1-Click Prompt Copy
            </span>
            <span style={{ fontSize: "20px", color: "#06B6D4", fontWeight: "600" }}>
              gptcommand.dev
            </span>
          </div>
        </div>
      ),
      {
        width: 1200,
        height: 630,
      }
    );
  } catch (e: any) {
    return new Response(`Failed to generate the image`, {
      status: 500,
    });
  }
}
