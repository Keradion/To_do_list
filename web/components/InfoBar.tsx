export function InfoBar() {
  return (
    <div className="info-bar" role="banner">
      <div className="info-bar__inner">
        <span className="info-bar__item">
          <span aria-hidden="true">📍</span>
          <strong>TM-5 Tower, 2nd Floor · Bole, Addis Ababa</strong>
        </span>
        <span className="info-bar__sep" aria-hidden="true">|</span>
        <span className="info-bar__item">
          <span aria-hidden="true">📞</span>
          <a href="tel:+251965312666" className="info-bar__phone">09-65-31-26-66</a>
          <span aria-hidden="true"> / </span>
          <a href="tel:+251947448440" className="info-bar__phone">09-47-44-84-40</a>
        </span>
      </div>
    </div>
  );
}
