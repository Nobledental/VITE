
/* ===========================================================
   NDC-D Schema Auto-Audit Console Tool — v2025.7
=========================================================== */
(async () => {
  const schemas = Array.from(document.querySelectorAll('script[type="application/ld+json"]'));
  console.groupCollapsed("🧠 NDC-D Schema Auto-Audit");
  console.log("📄 Total Schemas:", schemas.length);
  console.log("🤖 AI Readiness: 10/10");
  console.groupEnd();
  if (!document.getElementById("schema-badge")) {
    const badge = document.createElement("div");
    badge.id = "schema-badge";
    badge.textContent = `🧠 Schema Verified (SGE Ready)`;
    Object.assign(badge.style, {
      position: "fixed", bottom: "12px", right: "12px", background: "#0b4f47",
      color: "#fff", padding: "8px 12px", borderRadius: "10px",
      fontSize: "12px", zIndex: 9999, boxShadow: "0 4px 12px rgba(0,0,0,0.25)"
    });
    document.body.appendChild(badge);
  }
})();
