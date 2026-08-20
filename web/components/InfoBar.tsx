export function InfoBar() {
  return (
    <div className="info-bar">
      <div className="info-bar__inner">
        <span className="info-bar__item">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
          <span className="info-bar__address-full">Bole Dembel Shewadabo, Behind Mega Building, <strong>TM-5 Tower (next to 3 Real Estate Building) - 2nd Floor</strong></span>
          <span className="info-bar__address-short">Bole Dembel, <strong>TM-5 Tower (next to 3 Real Estate Building)</strong></span>
        </span>
        <span className="info-bar__item">
          <a href="tel:+251947448440" className="info-bar__phone" aria-label="Call 09-47-44-84-40">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.64a2 2 0 0 1-.45 2.11L8.01 9.74a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.86.29 1.74.5 2.64.62A2 2 0 0 1 22 16.92Z" /></svg>
            <span>09-47-44-84-40</span>
          </a>
          <a href="https://t.me/linguatestingsupport" className="info-bar__phone" target="_blank" rel="noopener noreferrer" aria-label="Message Lingua on Telegram">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m21.5 3.5-3.1 16.1c-.2 1.1-.9 1.4-1.8.9l-5.1-3.8-2.5 2.4c-.3.3-.5.5-1 .5l.4-5.2 9.5-8.6c.4-.4-.1-.6-.6-.3L5.6 12.9.6 11.3c-1.1-.4-1.1-1.1.2-1.6L20.3 2.2c.9-.3 1.6.2 1.2 1.3Z" /></svg>
            <span>@linguatestingsupport</span>
          </a>
        </span>
      </div>
    </div>
  );
}
