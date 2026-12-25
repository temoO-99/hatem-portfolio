// Original schematics for projects that have no public screenshots.
export default function Art({ kind }: { kind: "access" | "commerce" | "reports" }) {
  const box = (x: number, y: number, w: number, label: string, hot = false) => (
    <g key={label}>
      <rect x={x} y={y} width={w} height={44} fill={hot ? "#1b5def" : "#f4f4f4"} stroke="#191818" strokeOpacity={0.25} />
      <text x={x + w / 2} y={y + 27} textAnchor="middle" fill={hot ? "#f4f4f4" : "#191818"}>{label}</text>
    </g>
  );
  const flows = {
    access: { from: ["LPR / ANPR", "NFC · RFID", "QR tickets"], hub: "ASP.NET Core API", to: ["SQL Server", "Dashboard", "Payments"] },
    commerce: { from: ["Catalog", "Cart", "OTP sign-in"], hub: "Checkout", to: ["Tap payments", "E-invoice + QR", "SMS"] },
    reports: { from: ["Parking DB", "Identity DB", "Filters"], hub: "Service layer", to: ["PDF", "Excel", "REST API"] },
  }[kind];
  return (
    <svg className="art" viewBox="0 0 480 300" role="img" aria-label={`System diagram: ${flows.hub}`}>
      {[0, 1, 2].map((i) => (
        <g key={i} fill="none">
          <path className="art__wire" d={`M130 ${72 + i * 78} H155 V150 H172`} />
          <path className="art__wire" d={`M308 150 H325 V${72 + i * 78} H350`} />
        </g>
      ))}
      {flows.from.map((l, i) => box(18, 50 + i * 78, 112, l))}
      {box(172, 128, 136, flows.hub, true)}
      {flows.to.map((l, i) => box(350, 50 + i * 78, 112, l))}
    </svg>
  );
}
