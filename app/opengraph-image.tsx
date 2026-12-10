import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "ExamMate — Know what to study first";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          padding: "72px",
          alignItems: "center",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #f8f6ff 0%, #ebe7ff 100%)",
          color: "#17143b",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 690 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 38 }}>
            <div style={{ display: "flex", width: 54, height: 54, borderRadius: 18, alignItems: "center", justifyContent: "center", background: "#5549d8", color: "white", fontSize: 30, fontWeight: 800 }}>E</div>
            <span style={{ fontSize: 30, fontWeight: 800, letterSpacing: "-1px" }}>ExamMate</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 800, letterSpacing: "-3px", lineHeight: 1.08 }}>
            <div>Less stressing.</div>
            <div style={{ color: "#5549d8" }}>More studying.</div>
          </div>
          <div style={{ marginTop: 24, fontSize: 25, color: "#514d6a", lineHeight: 1.4 }}>Know what to study first.</div>
        </div>
        <div style={{ display: "flex", width: 270, height: 330, padding: 22, border: "1px solid #d8cff7", borderRadius: 28, flexDirection: "column", justifyContent: "center", gap: 18, background: "#ffffff", boxShadow: "0 24px 60px #30216b25", transform: "rotate(4deg)" }}>
          <div style={{ fontSize: 20, fontWeight: 800, color: "#5549d8" }}>YOUR STUDY PLAN</div>
          {["Priorities", "Topic review", "Study schedule"].map((label, index) => (
            <div key={label} style={{ display: "flex", alignItems: "center", gap: 13, padding: 15, border: "1px solid #e6e2f2", borderRadius: 13, fontSize: 19, fontWeight: 700 }}>
              <div style={{ display: "flex", width: 30, height: 30, borderRadius: 10, alignItems: "center", justifyContent: "center", background: index === 0 ? "#fff0e2" : index === 1 ? "#f2eaff" : "#e1f7f2", color: "#5549d8", fontSize: 16 }}>{index + 1}</div>
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
