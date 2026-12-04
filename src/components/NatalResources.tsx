export const NATAL_SLUG = "como-vender-mais-natal-2026";
export const NATAL_DESKTOP = "/images/blog/bora-vender-natal-2026-desktop.png";
export const NATAL_MOBILE = "/images/blog/bora-vender-natal-2026-mobile.png";
export const NATAL_PDF = "/ebooks/bora-vender-natal-2026.pdf";
export const NATAL_YOUTUBE = "https://youtu.be/hHj2a0F0kRY?si=JKCzIHKYQ6Ckpoe_";
export const NATAL_SPOTIFY = "https://spotifycreators-web.app.link/e/4K1BiXhnA8b";

export function NatalCover({ alt, priority = false }: { alt: string; priority?: boolean }) {
  return (
    <picture className="block w-full">
      <source media="(max-width: 767px)" srcSet={NATAL_MOBILE} />
      <img src={NATAL_DESKTOP} alt={alt} className="block h-auto w-full" loading={priority ? "eager" : "lazy"} />
    </picture>
  );
}

export function NatalResources({ showGuide = true, showPodcast = true, compact = false }: { showGuide?: boolean; showPodcast?: boolean; compact?: boolean }) {
  const buttons = (
    <div className={`grid grid-cols-1 gap-3 ${showGuide && showPodcast ? "sm:grid-cols-3" : showPodcast ? "sm:grid-cols-2" : ""}`}>
      {showGuide && <a href={NATAL_PDF} download className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#e0ae4f] px-4 py-3 text-center text-sm font-bold text-[#202640] transition hover:brightness-105">📘 Baixar e-book grátis</a>}
      {showPodcast && <a href={NATAL_YOUTUBE} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#b91c1c] px-4 py-3 text-center text-sm font-semibold text-white transition hover:brightness-110">▶ Podcast no YouTube</a>}
      {showPodcast && <a href={NATAL_SPOTIFY} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#147d4a] px-4 py-3 text-center text-sm font-semibold text-white transition hover:brightness-110">♫ Ouvir no Spotify</a>}
    </div>
  );
  if (compact) return <div className="mt-4" aria-label="Materiais Especial de Natal">{buttons}</div>;
  return (
    <section className="my-8 rounded-3xl bg-[#2f3453] p-6 text-white sm:p-8" aria-label="Materiais Especial de Natal">
      <span className="text-xs font-bold uppercase tracking-widest text-[#f3c96e]">Bora Vender+ • Especial de Natal</span>
      <h2 className="mt-2 text-2xl font-bold">Leve as estratégias com você</h2>
      <p className="mb-5 mt-2 text-sm text-slate-200">{showGuide && showPodcast ? "Baixe o guia gratuito e acompanhe o episódio especial." : showGuide ? "Baixe gratuitamente o guia completo." : "Escolha onde ouvir o episódio especial."}</p>
      {buttons}
    </section>
  );
}
