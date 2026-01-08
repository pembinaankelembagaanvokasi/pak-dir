export default function ActionButtons() {
  // Nomor TANPA + untuk WhatsApp
  const whatsappNumber = "628112551818";

  // Nomor DENGAN + untuk telp biasa (opsional)
  const phone = "+628112551818";

  const email = "abri@bp2mi.go.id";

  const mapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Kementrian+Pelindungan+Pekerja+Migran+Indonesia";

  return (
    <div className="actions">
      {/* WHATSAPP */}
      <a
        href={`https://wa.me/${whatsappNumber}`}
        target="_blank"
        rel="noopener noreferrer"
        className="action-btn"
        aria-label="WhatsApp"
      >
        📞
      </a>

      {/* EMAIL */}
      <a
        href={`mailto:${email}`}
        className="action-btn"
        aria-label="Email"
      >
        ✉️
      </a>

      {/* LOKASI */}
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="action-btn"
        aria-label="Lokasi"
      >
        📍
      </a>
    </div>
  );
}
