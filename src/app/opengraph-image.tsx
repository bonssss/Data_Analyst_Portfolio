import { ImageResponse } from "next/og";

export const alt = "Bonsa Desalegn — Data Analyst & Data Engineer Portfolio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #090d16 0%, #0f172a 58%, #0c4a6e 140%)",
          color: "#f8fafc",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 18,
              background: "#0284c7",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 800,
              letterSpacing: -2,
            }}
          >
            BD
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#7dd3fc", fontWeight: 600 }}>
            DATA • INSIGHTS • IMPACT
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", fontSize: 78, fontWeight: 800, letterSpacing: -3 }}>
            Bonsa Desalegn
          </div>
          <div style={{ display: "flex", fontSize: 34, color: "#38bdf8", fontWeight: 600 }}>
            Data Analyst &amp; Data Engineer
          </div>
          <div style={{ display: "flex", fontSize: 25, color: "#cbd5e1", maxWidth: 860 }}>
            Building resilient ETL pipelines and executive dashboards with Python, SQL and Power BI.
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {["Python", "SQL", "PostgreSQL", "Power BI", "ETL Pipelines"].map((skill) => (
            <div
              key={skill}
              style={{
                display: "flex",
                padding: "10px 22px",
                borderRadius: 999,
                border: "1px solid #1e40af",
                background: "rgba(2, 132, 199, 0.15)",
                fontSize: 19,
                color: "#e0f2fe",
              }}
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
