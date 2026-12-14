import { createRoot } from 'react-dom/client'
import { ArrowUpRight, Send, ChartNoAxesCombined, ShieldCheck, Bell, Users, Sparkles } from 'lucide-react'
import './style.css'

const CHANNEL_URL = 'https://t.me/+_DdLaT_ccKs0MDUy'

function App() {
  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Markobydet Crypto — головна">
          <span className="brand-mark"><ChartNoAxesCombined size={20} /></span>
          <span>MARKO<span className="brand-muted">BYDET</span></span>
        </a>
        <a className="top-link" href={CHANNEL_URL} target="_blank" rel="noreferrer">
          Telegram <ArrowUpRight size={15} />
        </a>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="pulse" /> CRYPTO COMMUNITY</div>
            <h1>Твій простір<br />у світі <span>крипти.</span></h1>
            <p className="hero-lead">
              Мій Telegram-канал про криптовалюти. Приєднуйся до <strong>@Markobydet</strong>
              та відкривай для себе криптосвіт разом зі мною.
            </p>
            <div className="hero-actions">
              <a className="primary-button" href={CHANNEL_URL} target="_blank" rel="noreferrer">
                <Send size={18} /> Перейти в Telegram <ArrowUpRight size={18} />
              </a>
              <a className="secondary-link" href="#about">Дізнатися більше <span>↓</span></a>
            </div>
            <div className="social-proof">
              <span className="proof-icon"><Users size={17} /></span>
              <span>Приєднуйся до криптоспільноти</span>
            </div>
          </div>

          <div className="hero-art" aria-label="Абстрактна криптовалютна графіка">
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="orbit orbit-c" />
            <div className="core-glow" />
            <div className="crypto-core">
              <span className="core-symbol">₿</span>
              <span className="core-caption">CRYPTO</span>
            </div>
            <div className="floating-card card-top"><span className="mini-symbol">↗</span><span><small>EXPLORE</small><b>Crypto world</b></span></div>
            <div className="floating-card card-bottom"><span className="mini-symbol mini-purple"><Sparkles size={15} /></span><span><small>JOIN THE CHANNEL</small><b>@Markobydet</b></span></div>
            <div className="art-label">LEARN · FOLLOW · EXPLORE</div>
          </div>
        </section>

        <section className="info-section" id="about">
          <div className="section-heading">
            <div className="eyebrow">WHY JOIN</div>
            <h2>Крипта ближче, <span>ніж здається.</span></h2>
            <p>Підписуйся на канал і залишайся на зв'язку з криптосвітом.</p>
          </div>
          <div className="feature-grid">
            <article className="feature-card">
              <span className="feature-icon"><ChartNoAxesCombined size={21} /></span>
              <h3>Криптотема</h3>
              <p>Контент і публікації, присвячені світу криптовалют.</p>
            </article>
            <article className="feature-card">
              <span className="feature-icon"><Bell size={21} /></span>
              <h3>Нові публікації</h3>
              <p>Заходь у канал, щоб не пропускати нові дописи.</p>
            </article>
            <article className="feature-card">
              <span className="feature-icon"><Users size={21} /></span>
              <h3>Криптоспільнота</h3>
              <p>Долучайся до аудиторії, якій цікавий крипторинок.</p>
            </article>
          </div>
        </section>

        <section className="join-section">
          <div className="join-card">
            <div className="join-decoration"><Send size={54} /></div>
            <div className="eyebrow"><span className="pulse" /> TELEGRAM CHANNEL</div>
            <h2>Побачимось <span>у Telegram.</span></h2>
            <p>Мій новий ТГК по крипті — підписуйся на @Markobydet.</p>
            <a className="primary-button" href={CHANNEL_URL} target="_blank" rel="noreferrer">
              Відкрити @Markobydet <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark"><ChartNoAxesCombined size={17} /></span>
          <span>MARKO<span className="brand-muted">BYDET</span></span>
        </a>
        <span>Криптовалютний Telegram-канал</span>
        <a href={CHANNEL_URL} target="_blank" rel="noreferrer">@Markobydet <ArrowUpRight size={14} /></a>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
