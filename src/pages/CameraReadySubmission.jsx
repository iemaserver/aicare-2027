import '../styles/page.css';

export default function CameraReadySubmission() {
  return (
    <div className="page-wrapper">
      {/* HERO */}
      <div className="page-hero">
        <div className="page-hero-inner">
          <span className="page-tag">AICARE 2027</span>
          <h1>Camera Ready Submission</h1>
          <p>Instructions and guidelines for submitting the final camera-ready paper.</p>
        </div>
      </div>

      {/* BODY */}
      <div className="page-body">
        <div className="page-card" style={{ textAlign: 'center', padding: '60px 24px' }}>
          <div style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #0056b3 0%, #8b5cf6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 24px',
            boxShadow: '0 10px 20px rgba(139, 92, 246, 0.3)',
            fontSize: '32px',
            color: '#fff'
          }}>
            📄
          </div>
          <h2 style={{
            fontFamily: "'Barlow Condensed', sans-serif",
            fontSize: '36px',
            fontWeight: '800',
            color: '#0056b3',
            borderBottom: 'none',
            marginBottom: '12px'
          }}>
            Coming Soon
          </h2>
          <p style={{ textAlign: 'center', fontSize: '16px', color: '#555', maxWidth: '520px', margin: '0 auto' }}>
            Camera ready submission instructions and guidelines will be announced soon. Please check back later.
          </p>
        </div>
      </div>
    </div>
  );
}
