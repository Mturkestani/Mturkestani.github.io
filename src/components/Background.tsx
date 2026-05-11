export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#07070b] via-[#0a0a14] to-[#07070b]" />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg" />

      {/* Aurora blobs */}
      <div
        className="aurora float-slow"
        style={{
          top: "-10%",
          left: "-10%",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(circle, rgba(139,92,246,0.5) 0%, transparent 70%)",
        }}
      />
      <div
        className="aurora float-slower"
        style={{
          top: "20%",
          right: "-10%",
          width: "550px",
          height: "550px",
          background:
            "radial-gradient(circle, rgba(34,211,238,0.4) 0%, transparent 70%)",
        }}
      />
      <div
        className="aurora float-slow"
        style={{
          bottom: "-15%",
          left: "30%",
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(236,72,153,0.25) 0%, transparent 70%)",
          animationDelay: "-8s",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#07070b]/60" />
    </div>
  );
}
