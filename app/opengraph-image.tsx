import { ImageResponse } from "next/og";

import { clinicMetadata } from "@/data/site";

export const runtime = "edge";

export const alt = `${clinicMetadata.name} premium dental clinic`;
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          height: "100%",
          width: "100%",
          background:
            "linear-gradient(135deg, rgba(16,59,71,1) 0%, rgba(15,118,110,1) 55%, rgba(236,245,244,1) 100%)",
          color: "#eff8fb",
          padding: "56px",
          fontFamily: "sans-serif"
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            borderRadius: "32px",
            border: "1px solid rgba(255,255,255,0.18)",
            background: "rgba(255,255,255,0.08)",
            padding: "48px"
          }}
        >
          <div style={{ fontSize: 28, letterSpacing: "0.34em", textTransform: "uppercase" }}>
            Boutique Dental Care
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "760px" }}>
            <div style={{ fontSize: 76, lineHeight: 0.95, fontWeight: 700 }}>
              {clinicMetadata.name}
            </div>
            <div style={{ fontSize: 34, lineHeight: 1.2 }}>{clinicMetadata.tagline}</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26 }}>
            <div>{clinicMetadata.city}, California</div>
            <div>{clinicMetadata.phone}</div>
          </div>
        </div>
      </div>
    ),
    size
  );
}
