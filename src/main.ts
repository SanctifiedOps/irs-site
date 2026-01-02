import './style.css'

const contractAddress =
  '54DK7KXSFxKQvf5MdFqUdeKtM9KExn3kZtKoAMVSpump'

const galleryImages = [
  { src: '/chan (1).png', alt: 'IRS-Chan poster 1' },
  { src: '/chan (2).png', alt: 'IRS-Chan poster 2' },
  { src: '/chan (3).png', alt: 'IRS-Chan poster 3' },
  { src: '/chan (4).png', alt: 'IRS-Chan poster 4' },
]

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('App container missing')
}

app.innerHTML = `
  <main class="page">
    <div class="bg-orb orb-one"></div>
    <div class="bg-orb orb-two"></div>
    <div class="bg-orb orb-three"></div>
    <nav class="nav reveal">
      <div class="nav-left">
        <img src="/irs-logo.png" alt="IRS-Chan logo" class="nav-logo" />
        <span class="nav-brand">IRS-Chan</span>
      </div>
      <div class="nav-actions">
        <button class="btn chip copy-ca" type="button">Copy CA</button>
        <a
          class="btn primary small"
          href="https://jup.ag/tokens/54DK7KXSFxKQvf5MdFqUdeKtM9KExn3kZtKoAMVSpump"
          target="_blank"
          rel="noreferrer"
        >
          Buy now
        </a>
        <a
          class="btn ghost small"
          href="https://x.com/i/communities/2007113722871836863"
          target="_blank"
          rel="noreferrer"
        >
          X com
        </a>
      </div>
    </nav>
    <header class="hero section reveal">
      <div class="eyebrow">IRS-Chan on Solana</div>
      <h1>Did you remember to do your taxes?</h1>
      <div class="hero-visual">
        <img src="/chan-hero.jpg" alt="IRS-Chan hero art" />
      </div>
      <p class="lede">
        Solana's cutest auditor with a ruthless checklist. We're a meme coin of
        tax dodgers, and IRS-Chan is hunting every receipt until we file.
      </p>
      <div class="cta-row">
        <a
          class="btn primary"
          href="https://jup.ag/tokens/54DK7KXSFxKQvf5MdFqUdeKtM9KExn3kZtKoAMVSpump"
          target="_blank"
          rel="noreferrer"
        >
          Buy IRS-Chan
        </a>
        <a
          class="btn outline"
          href="https://dexscreener.com/solana/54dk7kxsfxkqvf5mdfqudektm9kexn3kztkoamvspump"
          target="_blank"
          rel="noreferrer"
        >
          Dexscreener
        </a>
        <a
          class="btn ghost"
          href="https://x.com/i/communities/2007113722871836863"
          target="_blank"
          rel="noreferrer"
        >
          X Community
        </a>
      </div>
      <div class="ca-card">
        <div class="ca-text">
          <span class="label">Contract</span>
          <code id="ca-text">${contractAddress}</code>
        </div>
        <button class="btn chip copy-ca" type="button">Copy CA</button>
      </div>
    </header>

    <section class="section lore-area reveal">
      <div class="lore-card">
        <h2>The audit we can't dodge</h2>
        <p>
          We joked about skipping taxes and summoned IRS-Chan. She stepped off
          the meme page with a pastel clipboard and a ledger for every wallet on
          Solana.
        </p>
        <p>
          The coin is our confession slip and rally cry. We chase pumps, we dodge
          paperwork, and we know she's watching. When the charts spike, she
          expects receipts. When rugs appear, she names names.
        </p>
        <p>
          Join the surveillance—we file together, we build together, and we make
          sure no degen slips the net.
        </p>
        <a
          class="btn secondary lore-cta"
          href="https://www.reddit.com/r/Hololive/comments/of91me/please_help_me_with_my_taxes_irschan/"
          target="_blank"
          rel="noreferrer"
        >
          Read the lore
        </a>
      </div>
    </section>

    <section class="section gallery reveal">
      <div class="gallery-grid">
        ${galleryImages
          .map(
            (image) => `
              <button
                class="gallery-thumb"
                data-src="${encodeURI(image.src)}"
                data-alt="${image.alt}"
                type="button"
              >
                <img
                  src="${encodeURI(image.src)}"
                  alt="${image.alt}"
                  loading="lazy"
                />
                <span class="thumb-label">${image.alt}</span>
              </button>
            `,
          )
          .join('')}
      </div>
    </section>

    <section class="section vibe-grid reveal">
      <article class="vibe-card">
        <div class="badge">Step 1</div>
        <h2>Grab a Solana wallet</h2>
        <p>
          Download Phantom or Solflare. Fund it with SOL so you can move fast
          when IRS-Chan calls roll.
        </p>
      </article>
      <article class="vibe-card">
        <div class="badge alt">Step 2</div>
        <h2>Swap on Jupiter</h2>
        <p>
          Open Jupiter, search IRS-Chan, and swap. No excuses, no delays.
        </p>
        <div class="copy-inline">
          <span class="label">Need the CA?</span>
          <button class="btn micro copy-ca" type="button">Copy CA</button>
        </div>
      </article>
      <article class="vibe-card">
        <div class="badge">Step 3</div>
        <h2>File when we make it</h2>
        <p>
          When the bags hit millions, remember who was watching. File your
          gains—or expect a pastel audit.
        </p>
      </article>
    </section>

    <section class="section footer reveal">
      <div class="footer-left">
        <p class="label">IRS-Chan on Solana</p>
        <p class="muted">
          Fan-made, kawaii-first, and community-driven. Always do your own research
          before you ape into any token.
        </p>
      </div>
      <div class="footer-actions">
        <a
          class="btn ghost"
          href="https://dexscreener.com/solana/54dk7kxsfxkqvf5mdfqudektm9kexn3kztkoamvspump"
          target="_blank"
          rel="noreferrer"
        >
          View chart
        </a>
        <a
          class="btn primary"
          href="https://jup.ag/tokens/54DK7KXSFxKQvf5MdFqUdeKtM9KExn3kZtKoAMVSpump"
          target="_blank"
          rel="noreferrer"
        >
          Buy IRS-Chan
        </a>
      </div>
    </section>

    <div class="lightbox" id="lightbox" aria-hidden="true">
      <div class="lightbox-content">
        <button class="lightbox-close" type="button" aria-label="Close lightbox">
          &times;
        </button>
        <img src="" alt="" />
        <div class="lightbox-actions">
          <a class="btn secondary download-btn" href="#" download>
            Download
          </a>
        </div>
      </div>
    </div>
  </main>
`

const copyButtons = document.querySelectorAll<HTMLButtonElement>('.copy-ca')

copyButtons.forEach((button) => {
  const originalLabel = button.textContent?.trim() || 'Copy CA'
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(contractAddress)
      button.textContent = 'Copied!'
    } catch (error) {
      button.textContent = 'Clipboard blocked'
    } finally {
      setTimeout(() => {
        button.textContent = originalLabel
      }, 1200)
    }
  })
})

const lightbox = document.getElementById('lightbox')
const lightboxImg = lightbox?.querySelector<HTMLImageElement>('img')
const downloadLink = lightbox?.querySelector<HTMLAnchorElement>('.download-btn')
const closeLightboxButton =
  lightbox?.querySelector<HTMLButtonElement>('.lightbox-close')

const openLightbox = (src: string, alt: string) => {
  if (!lightbox || !lightboxImg || !downloadLink) return
  lightboxImg.src = src
  lightboxImg.alt = alt
  downloadLink.href = src
  downloadLink.download = alt.replace(/\s+/g, '_').toLowerCase() || 'irs-chan'
  lightbox.classList.add('open')
  lightbox.setAttribute('aria-hidden', 'false')
}

const closeLightbox = () => {
  if (!lightbox || !lightboxImg) return
  lightbox.classList.remove('open')
  lightbox.setAttribute('aria-hidden', 'true')
  lightboxImg.src = ''
  lightboxImg.alt = ''
}

document
  .querySelectorAll<HTMLButtonElement>('.gallery-thumb')
  .forEach((thumb) => {
    thumb.addEventListener('click', () => {
      const src = thumb.dataset.src
      const alt = thumb.dataset.alt || 'IRS-Chan'
      if (src) openLightbox(src, alt)
    })
  })

closeLightboxButton?.addEventListener('click', closeLightbox)

lightbox?.addEventListener('click', (event) => {
  if (event.target === lightbox) {
    closeLightbox()
  }
})

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && lightbox?.classList.contains('open')) {
    closeLightbox()
  }
})

const revealEls = document.querySelectorAll<HTMLElement>('.reveal')

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show')
          observer.unobserve(entry.target)
        }
      })
    },
    { threshold: 0.15 },
  )

  revealEls.forEach((el) => observer.observe(el))
} else {
  revealEls.forEach((el) => el.classList.add('show'))
}
