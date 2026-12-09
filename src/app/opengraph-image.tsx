import { ImageResponse } from "next/og";

export const alt = "GTA Clear Junk Removal. Same-day residential, commercial and estate junk hauling in Mississauga and the GTA.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#090E11", color: "#F8FAFC", padding: "64px 72px", position: "relative", fontFamily: "sans-serif" }}>
        <div style={{ position: "absolute", left: -160, top: -120, width: 620, height: 620, borderRadius: 620, backgroundImage: "radial-gradient(closest-side, rgba(16,185,129,.35), rgba(16,185,129,0))", display: "flex" }} />
        <div style={{ position: "absolute", right: -120, bottom: -180, width: 560, height: 560, borderRadius: 560, backgroundImage: "radial-gradient(closest-side, rgba(245,158,11,.22), rgba(245,158,11,0))", display: "flex" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="76" height="76" viewBox="0 0 40 40">
            <rect x="1" y="1" width="38" height="38" rx="11" fill="#0d1519" stroke="#10B981" strokeOpacity=".6" />
            <path d="M11 24.5 20 12l9 12.5" fill="none" stroke="#10B981" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M13.5 28.5h13" stroke="#F8FAFC" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="20" cy="20.5" r="2.2" fill="#F59E0B" />
          </svg>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#10B981" }}>MISSISSAUGA · GREATER TORONTO AREA</div>
        </div>
        <div style={{ display: "flex", marginTop: 54, fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1 }}>GTA CLEAR</div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 800, letterSpacing: -3, lineHeight: 1, color: "#10B981" }}>JUNK REMOVAL</div>
        <div style={{ display: "flex", marginTop: 26, fontSize: 30, color: "#94A3B8", maxWidth: 900 }}>Same-Day Residential, Commercial and Estate Junk Hauling</div>
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 54, display: "flex", alignItems: "center", gap: 22, padding: "20px 26px", borderRadius: 18, border: "1px solid rgba(248,250,252,.14)", background: "rgba(248,250,252,.05)", fontSize: 24, letterSpacing: 2 }}>
          <span style={{ color: "#F59E0B" }}>5.0 ★ RATED</span><span style={{ color: "#475569" }}>•</span>
          <span>OPEN 6:30 AM – 10:30 PM</span><span style={{ color: "#475569" }}>•</span>
          <span style={{ color: "#10B981" }}>(437) 778-0105</span><span style={{ color: "#475569" }}>•</span>
          <span>92 LAKESHORE RD E</span>
        </div>
      </div>
    ),
    size,
  );
}
