export default function InfoCard() {
  return (
    <>
      {/* TELEPON */}
      <div className="card">
        <div className="info-row">
          <div className="info-icon">📱</div>
          <div className="info-content">
            <div className="info-title">+62 811-2511-818</div>
            <div className="info-subtitle">Telepon Pribadi</div>
          </div>
        </div>
      </div>

      {/* EMAIL */}
      <div className="card">
        <div className="info-row">
          <div className="info-icon">✉️</div>
          <div className="info-content">
            <div className="info-title">abri@bp2mi.go.id</div>
            <div className="info-subtitle">Email</div>
          </div>
        </div>

        <div className="divider" />

        <div className="info-row">
          <div className="info-icon">✉️</div>
          <div className="info-content">
            <div className="info-title">abridanar@gmail.com</div>
            <div className="info-subtitle">Email</div>
          </div>
        </div>
      </div>

      {/* LOKASI */}
      <div className="card">
        <div className="info-row">
          <div className="info-icon">📍</div>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Kementrian+Pelindungan+Pekerja+Migran+Indonesia"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            Tunjukkan di peta
          </a>
        </div>
      </div>

      {/* INSTANSI */}
      <div className="card">
        <div className="info-row">
          <div className="info-icon">💼</div>
          <div className="info-content">
            <div className="info-title">
              Kementrian Pelindungan Pekerja Migran Indonesia
            </div>
            <div className="info-subtitle">
              Direktur Pemberdayaan Kelembagaan Vokasi PMI
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
