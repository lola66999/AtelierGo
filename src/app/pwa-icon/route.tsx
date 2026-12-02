import { ImageResponse } from "next/og";

export function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const requested = Number(searchParams.get("size")) || 512;
  const size = Math.min(1024, Math.max(32, Math.round(requested)));
  const maskable = searchParams.get("maskable") === "1";
  // Maskable ikonkada belgi kichikroq bo'ladi (telefon uni yumaloq kesib qo'yishi mumkin)
  const glyph = Math.round(size * (maskable ? 0.5 : 0.58));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #521729 0%, #962544 100%)",
        }}
      >
        <svg
          width={glyph}
          height={glyph}
          viewBox="0 0 24 24"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="6" cy="6" r="3" />
          <path d="M8.12 8.12 12 12" />
          <path d="M20 4 8.12 15.88" />
          <circle cx="6" cy="18" r="3" />
          <path d="M14.8 14.8 20 20" />
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}