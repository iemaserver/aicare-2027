const announcements = [
  {
    text: "🚀 THE LAST DATE OF PAPER SUBMISSION IS EXTENDED UPTO 30TH NOVEMBER 2026",
    highlight: " (HARD DEADLINE)"
  },
  {
    text: "🚀 All accepted and presented papers will be published in IEEE Xplore",
    highlight: ""
  },
  {
    text: "🚀 THE LAST DATE OF PAPER SUBMISSION IS EXTENDED UPTO 30TH NOVEMBER 2026",
    highlight: " (HARD DEADLINE)"
  }
];

export default function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <div className="announcement-inner">
        {announcements.map((item, i) => (
          <span key={i} className="announcement-text">
            {item.text}
            <span style={{ color: '#ff3333', fontWeight: 'bold' }}>
              {item.highlight}
            </span>
            &nbsp; • &nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}