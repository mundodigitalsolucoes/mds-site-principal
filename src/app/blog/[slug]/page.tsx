import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import BoraVenderLeadGate from "@/components/BoraVenderLeadGate";
import BoraVenderPizzariasLeadGate from "@/components/BoraVenderPizzariasLeadGate";
import { getAllPosts, getPostBySlug, getRelatedPosts } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

const BORA_VENDER_SETEMBRO_SLUG = "3-datas-de-setembro-para-vender-mais";
const BORA_VENDER_PIZZARIAS_SLUG = "12-campanhas-para-pizzaria-aumentar-faturamento";
const DIA_DO_CLIENTE_SLUG = "dia-do-cliente-como-vender-mais";
const GOOGLE_IA_SLUG = "como-aparecer-google-pesquisas-ia";
const BORA_VENDER_OUTUBRO_SLUG = "como-vender-mais-outubro";
const BLACK_FRIDAY_SLUG = "black-friday-2026-pequenas-empresas";
const BLACK_FRIDAY_PDF = "/ebooks/bvmais-black-friday-2026-final-github.pdf";
const BLACK_FRIDAY_YOUTUBE = "https://youtu.be/nLKnvM1YRds?si=I_RYzDW9Fqt5x1oA";
const BLACK_FRIDAY_SPOTIFY = "https://spotifycreators-web.app.link/e/Q66qiCi5G7b";
const OUTUBRO_EBOOK_URL = "/ebooks/bora-vender-mais-outubro-2026.pdf";
const OUTUBRO_YOUTUBE_URL = "https://youtu.be/equ1-tRlpAg?si=JHOgX22V_a0JLwyN";
const OUTUBRO_SPOTIFY_URL = "https://open.spotify.com/episode/3i3maXmM5AodaqrQfjsrCR?si=F6cCmPeoTuObTwsD-BGDMQ";

const SITE_PROFISSIONAL_URL = "https://site.mundodigitalsolucoes.com.br/";

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function formatInlineMarkdown(text: string) {
  const parts = text.split(/(\*\*.*?\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g);

  return parts.map((part, index) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);

    if (link) {
      return (
        <a
          key={index}
          href={link[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-[#374b89] underline decoration-[#374b89]/30 underline-offset-4 transition hover:text-[#2f3453]"
        >
          {link[1]}
        </a>
      );
    }

    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    return part;
  });
}

function renderGuideBanner(index: number) {
  return <BoraVenderLeadGate key={index} variant="guide" />;
}

function renderOutubroResources(index: number) {
  return (
    <section key={index} className="my-10 overflow-hidden rounded-3xl bg-[#2f3453] p-6 text-white shadow-lg sm:p-8">
      <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#f3c96e]">Bora Vender+ • Outubro 2026</span>
      <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Leve as estratégias com você</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
        Baixe gratuitamente o e-book completo ou continue esta edição em áudio no YouTube e Spotify.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <a href={OUTUBRO_EBOOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#e0ae4f] px-4 py-3 text-center text-sm font-bold text-[#202640] transition hover:brightness-105">
          📘 Baixar e-book grátis
        </a>
        <a href={OUTUBRO_YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/15">
          ▶ Assistir no YouTube
        </a>
        <a href={OUTUBRO_SPOTIFY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/15">
          ♫ Ouvir no Spotify
        </a>
      </div>
    </section>
  );
}

function renderSiteBanner(index: number, bannerNumber: 1 | 2 | 3) {
  const banner = String(bannerNumber).padStart(2, "0");
  const href = `${SITE_PROFISSIONAL_URL}?utm_source=blog&utm_medium=cta_banner&utm_campaign=como-aparecer-google-pesquisas-ia&utm_content=banner_site${banner}`;

  return (
    <a
      key={index}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="my-8 block overflow-hidden rounded-2xl shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      aria-label="Conhecer Site Profissional da Mundo Digital Soluções"
    >
      <picture>
        <source media="(max-width: 639px)" srcSet={`/images/banners/banner-site${banner}-mobile.png`} />
        <img
          src={`/images/banners/banner-site${banner}-desktop.png`}
          alt="Site Profissional: construa sua presença digital e seja encontrado no Google e nas pesquisas por IA"
          className="h-auto w-full"
          loading="lazy"
        />
      </picture>
    </a>
  );
}

function renderContentBlocks(content: string, slug: string) {
  const blocks = content
    .trim()
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks.map((block, index) => {
    if (slug === "como-vender-mais-natal-2026" && ["**[RECURSOS BV NATAL]**", "**[EBOOK BV NATAL]**", "**[PODCAST BV NATAL]**"].includes(block)) {
      const showGuide = block !== "**[PODCAST BV NATAL]**";
      const showPodcast = block !== "**[EBOOK BV NATAL]**";
      return (
        <section key={index} className="my-8 rounded-3xl bg-[#2f3453] p-6 text-white sm:p-8" aria-label="Materiais Especial de Natal">
          <span className="text-xs font-bold uppercase tracking-widest text-[#f3c96e]">Bora Vender+ • Especial de Natal</span>
          <h2 className="mt-2 text-2xl font-bold">Leve as estratégias com você</h2>
          <p className="mt-2 text-sm text-slate-200">Materiais complementares em breve.</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            {showGuide && <span className="rounded-xl bg-[#e0ae4f] px-4 py-4 text-center text-sm font-bold text-[#202640]">E-book gratuito • Em breve</span>}
            {showPodcast && <span className="rounded-xl border border-white/20 px-4 py-4 text-center text-sm">YouTube • Em breve</span>}
            {showPodcast && <span className="rounded-xl border border-white/20 px-4 py-4 text-center text-sm">Spotify • Em breve</span>}
          </div>
        </section>
      );
    }

    if (
      (slug === BORA_VENDER_SETEMBRO_SLUG || slug === DIA_DO_CLIENTE_SLUG) &&
      block === "**[DOWNLOAD DO GUIA SERÁ INSERIDO AQUI]**"
    ) {
      return renderGuideBanner(index);
    }

    if (
      slug === BORA_VENDER_OUTUBRO_SLUG &&
      block === "**[RECURSOS BORA VENDER OUTUBRO]**"
    ) {
      return renderOutubroResources(index);
    }

    if (slug === GOOGLE_IA_SLUG) {
      if (block === "**[CTA SITE PROFISSIONAL 1]**") return renderSiteBanner(index, 1);
      if (block === "**[CTA SITE PROFISSIONAL 2]**") return renderSiteBanner(index, 2);
      if (block === "**[CTA SITE PROFISSIONAL 3]**") return renderSiteBanner(index, 3);
    }

    if (slug === "black-friday-2026-pequenas-empresas" && block === "**[FERRAMENTAS BV BLACK FRIDAY]**") {
      return <a key={index} href="/ferramentas/black-friday-2026/" className="my-10 block overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:shadow-lg" aria-label="Usar calculadora e planilha online gratuitamente">
        <picture>
          <source media="(max-width: 639px)" srcSet="/images/blog/bv-black-friday-ferramentas-mobile.webp" />
          <img src="/images/blog/bv-black-friday-ferramentas.webp" alt="Calculadora e Planilha Online. Acesse as ferramentas desta edição no site MDS." className="h-auto w-full" loading="lazy" />
        </picture>
      </a>;
    }
    if (slug === "black-friday-2026-pequenas-empresas" && block === "**[CONSULTORIA BV BLACK FRIDAY]**") {
      return <a key={index} href="/#contato" className="my-10 block overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:shadow-lg" aria-label="Agende uma consultoria gratuita com a Mundo Digital Soluções">
        <picture>
          <source media="(max-width: 639px)" srcSet="/images/blog/bv-black-friday-consultoria-mobile.webp" />
          <img src="/images/blog/bv-black-friday-consultoria.webp" alt="Quer acelerar seus resultados? Agende uma consultoria gratuita com a Mundo Digital Soluções." className="h-auto w-full" loading="lazy" />
        </picture>
      </a>;
    }
    if (slug === "black-friday-2026-pequenas-empresas" && block === "**[EBOOK BV BLACK FRIDAY]**") {
      return <a key={index} href={BLACK_FRIDAY_PDF} target="_blank" rel="noopener noreferrer" className="my-10 block overflow-hidden rounded-2xl transition hover:-translate-y-0.5 hover:shadow-lg" aria-label="Baixar e-book grátis Black Friday 2026 em PDF">
        <picture>
          <source media="(max-width: 639px)" srcSet="/images/blog/bv-black-friday-ebook-mobile.webp" />
          <img src="/images/blog/bv-black-friday-ebook.webp" alt="Black Friday 2026. E-book grátis: estratégias, campanhas e ferramentas para vender mais." className="h-auto w-full" loading="lazy" />
        </picture>
      </a>;
    }

    if (slug === BLACK_FRIDAY_SLUG && block === "**[PODCAST BV BLACK FRIDAY]**") {
      return (
        <div key={index} className="my-8 grid grid-cols-1 gap-3 sm:grid-cols-2" aria-label="Ouça o podcast Black Friday 2026">
          <a href={BLACK_FRIDAY_YOUTUBE} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center rounded-xl bg-[#2f3453] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#374b89]">▶ Assistir ao podcast no YouTube</a>
          <a href={BLACK_FRIDAY_SPOTIFY} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center justify-center rounded-xl bg-[#147d4a] px-5 py-3 text-center font-semibold text-white transition hover:bg-[#10683e]">♫ Ouvir o podcast no Spotify</a>
        </div>
      );
    }

    if (block.startsWith("## ")) {
      return (
        <h2 key={index} className="mt-10 text-2xl font-bold tracking-tight text-[#2f3453] md:text-3xl">
          {formatInlineMarkdown(block.replace(/^## /, ""))}
        </h2>
      );
    }

    if (block.startsWith("### ")) {
      return (
        <h3 key={index} className="mt-8 text-xl font-bold text-[#2f3453] md:text-2xl">
          {formatInlineMarkdown(block.replace(/^### /, ""))}
        </h3>
      );
    }

    const lines = block.split("\n").map((line) => line.trim());
    if (lines.every((line) => line.startsWith("- "))) {
      return (
        <ul key={index} className="mt-5 list-disc space-y-2 pl-6 text-base leading-8 text-slate-700 marker:text-[#374b89]">
          {lines.map((line, lineIndex) => (
            <li key={lineIndex}>{formatInlineMarkdown(line.replace(/^- /, ""))}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={index} className="mt-5 text-base leading-8 text-slate-700">
        {formatInlineMarkdown(block.replace(/\n/g, " "))}
      </p>
    );
  });
}

export async function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) return { title: "Artigo não encontrado | Mundo Digital Soluções" };

  const canonicalUrl = `/blog/${post.slug}`;

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.seoDescription,
      url: canonicalUrl,
      siteName: "Mundo Digital Soluções",
      locale: "pt_BR",
      images: [post.coverImage],
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const articleUrl = `https://mundodigitalsolucoes.com.br/blog/${post.slug}`;
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription,
    image: [`https://mundodigitalsolucoes.com.br${post.coverImage}`],
    datePublished: post.publishedAt,
    dateModified: post.publishedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Person",
      name: post.author,
    },
    publisher: {
      "@type": "Organization",
      name: "Mundo Digital Soluções",
      url: "https://mundodigitalsolucoes.com.br",
      logo: {
        "@type": "ImageObject",
        url: "https://mundodigitalsolucoes.com.br/logo-mundo-digital.png",
      },
    },
  };

  const relatedPosts = getRelatedPosts(post.slug, post.category, 3);
  const contentBlocks = renderContentBlocks(post.content, post.slug);
  const middleIndex = Math.ceil(contentBlocks.length / 2);
  const showSecondaryCta = post.slug !== BORA_VENDER_SETEMBRO_SLUG;
  const showAudioPlayer = post.slug === BORA_VENDER_SETEMBRO_SLUG;
  const showPizzariasPlaybook = post.slug === BORA_VENDER_PIZZARIAS_SLUG;
  const showDiaDoClienteResources = post.slug === DIA_DO_CLIENTE_SLUG;
  const showOutubroResources = post.slug === BORA_VENDER_OUTUBRO_SLUG;
  const showBlackFridayResources = post.slug === BLACK_FRIDAY_SLUG;

  return (
    <main id="topo" className="bg-white text-slate-900 selection:bg-[#374b89] selection:text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <section className="border-b border-slate-200 bg-gradient-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-4xl px-6 py-12 md:px-8 md:py-16">
          <nav className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">
            <Link href="/" className="hover:text-[#374b89]">Início</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#374b89]">Blog</Link>
            <span>/</span>
            <span className="text-slate-700">{post.category}</span>
          </nav>

          <span className="inline-flex rounded-full bg-[#374b89]/10 px-4 py-1 text-sm font-semibold text-[#374b89]">{post.category}</span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#2f3453] md:text-5xl">{post.title}</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">{post.excerpt}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-3">
              {post.authorImage && (
                <Image src={post.authorImage} alt={post.author} width={44} height={44} className="h-11 w-11 rounded-full object-cover ring-2 ring-[#374b89]/10" />
              )}
              <div className="flex flex-col leading-tight">
                <span className="font-semibold text-[#2f3453]">{post.author}</span>
                <span className="text-xs text-slate-500">Especialista em marketing e vendas</span>
              </div>
            </div>
            <span className="hidden text-slate-300 md:inline">•</span>
            <span>{formatDate(post.publishedAt)}</span>
            <span className="text-slate-300">•</span>
            <span>{post.readingTime} de leitura</span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-8 md:px-8">
        <div className="relative h-[240px] overflow-hidden rounded-3xl bg-slate-100 md:h-[420px]">
          <Image src={showBlackFridayResources ? "/images/blog/bv-black-friday-ebook.webp" : post.coverImage} alt={post.title} fill priority className="object-cover" />
        </div>

        {post.slug === BORA_VENDER_SETEMBRO_SLUG && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a href="#baixar-guia" className="inline-flex w-full items-center justify-center rounded-xl bg-[#e0ae4f] px-5 py-3.5 text-sm font-bold text-[#202640] transition hover:brightness-105">
              Baixar Guia grátis
            </a>
            <a href="#ouvir-guia" className="inline-flex w-full items-center justify-center rounded-xl border border-[#374b89]/20 bg-[#374b89]/10 px-5 py-3.5 text-sm font-semibold text-[#2f3453] transition hover:bg-[#374b89]/15">
              Ouvir Guia em áudio
            </a>
          </div>
        )}

        {showDiaDoClienteResources && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <a href="#baixar-guia" className="inline-flex w-full items-center justify-center rounded-xl bg-[#e0ae4f] px-5 py-3.5 text-sm font-bold text-[#202640] transition hover:brightness-105">
              Baixar E-book Bora Vender+ grátis
            </a>
            <a href="#ouvir-dia-do-cliente" className="inline-flex w-full items-center justify-center rounded-xl border border-[#374b89]/20 bg-[#374b89]/10 px-5 py-3.5 text-sm font-semibold text-[#2f3453] transition hover:bg-[#374b89]/15">
              ▶ Ouça nosso podcast Bora Vender+ Dia do Cliente
            </a>
          </div>
        )}

        {showBlackFridayResources && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Materiais Bora Vender+ Black Friday 2026">
            <a href={BLACK_FRIDAY_PDF} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-xl bg-[#e0ae4f] px-4 py-3 text-center text-sm font-bold text-[#202640] transition hover:brightness-105">📘 Baixar e-book grátis</a>
            <a href={BLACK_FRIDAY_YOUTUBE} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#374b89]/20 bg-[#374b89]/10 px-4 py-3 text-center text-sm font-semibold text-[#2f3453] transition hover:bg-[#374b89]/15">▶ Podcast no YouTube</a>
            <a href={BLACK_FRIDAY_SPOTIFY} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center justify-center rounded-xl border border-[#374b89]/20 bg-[#374b89]/10 px-4 py-3 text-center text-sm font-semibold text-[#2f3453] transition hover:bg-[#374b89]/15">♫ Ouvir no Spotify</a>
          </div>
        )}

        {showOutubroResources && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a href={OUTUBRO_EBOOK_URL} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center rounded-xl bg-[#e0ae4f] px-5 py-3.5 text-center text-sm font-bold text-[#202640] transition hover:brightness-105">
              📘 Baixar e-book grátis
            </a>
            <a href={OUTUBRO_YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center rounded-xl border border-[#374b89]/20 bg-[#374b89]/10 px-5 py-3.5 text-center text-sm font-semibold text-[#2f3453] transition hover:bg-[#374b89]/15">
              ▶ Podcast no YouTube
            </a>
            <a href={OUTUBRO_SPOTIFY_URL} target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center rounded-xl border border-[#374b89]/20 bg-[#374b89]/10 px-5 py-3.5 text-center text-sm font-semibold text-[#2f3453] transition hover:bg-[#374b89]/15">
              ♫ Ouvir no Spotify
            </a>
          </div>
        )}

        {showPizzariasPlaybook && (
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a href="#baixar-playbook-pizzarias" className="inline-flex w-full items-center justify-center rounded-xl bg-[#e0ae4f] px-5 py-3.5 text-sm font-bold text-[#202640] transition hover:brightness-105">
              Baixar Playbook grátis
            </a>
            <a href="https://youtu.be/Wkvwo0ZZrmQ?si=tOQbD4-5vciwzKNE" target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center rounded-xl border border-[#374b89]/20 bg-[#374b89]/10 px-5 py-3.5 text-sm font-semibold text-[#2f3453] transition hover:bg-[#374b89]/15">
              ▶ Podcast no YouTube
            </a>
            <a href="https://open.spotify.com/episode/75OXbLig6DJVpfmD5bN8ue?si=L-I4D0r2RlySV9Y-KhCw8Q" target="_blank" rel="noopener noreferrer" className="inline-flex w-full items-center justify-center rounded-xl border border-[#374b89]/20 bg-[#374b89]/10 px-5 py-3.5 text-sm font-semibold text-[#2f3453] transition hover:bg-[#374b89]/15">
              ♫ Ouvir no Spotify
            </a>
          </div>
        )}
      </section>

      {showAudioPlayer && <BoraVenderLeadGate variant="audio" />}
      {showDiaDoClienteResources && (
        <section id="ouvir-dia-do-cliente" className="mx-auto max-w-4xl px-6 pb-4 md:px-8" aria-label="Podcast Bora Vender+ Dia do Cliente">
          <div className="overflow-hidden rounded-3xl bg-[#2f3453] text-white shadow-xl ring-1 ring-[#374b89]/20">
            <div className="p-6 sm:p-8">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#f3c96e]">Bora Vender+ • Dia do Cliente</span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">Ouça nosso podcast sobre a campanha</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">O áudio de setembro aprofunda as estratégias do Bora Vender+, incluindo a campanha Cliente Indica Cliente.</p>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.07] p-3 sm:p-4">
                <audio controls preload="metadata" className="block h-12 w-full" aria-label="Podcast Bora Vender+ Setembro 2026">
                  <source src="/audios/blog/bora-vender-mais-setembro-2026.MP3" type="audio/mpeg" />
                  Seu navegador não suporta reprodução de áudio.
                </audio>
              </div>
            </div>
          </div>
        </section>
      )}
      {showPizzariasPlaybook && <BoraVenderPizzariasLeadGate />}

      <article className="mx-auto max-w-4xl px-6 pb-8 md:px-8">
        <div className="max-w-none">{contentBlocks.slice(0, middleIndex)}</div>

        {post.cta && (
          <div className="my-10 rounded-3xl bg-[#2f3453] px-8 py-10 text-white">
            <h2 className="text-2xl font-bold">{post.cta.title}</h2>
            <p className="mt-3 text-base leading-7 text-slate-200">{post.cta.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={post.cta.primaryHref} className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#2f3453] transition hover:opacity-90">{post.cta.primaryLabel}</Link>
              {showSecondaryCta && post.cta.secondaryLabel && post.cta.secondaryHref && (
                <Link href={post.cta.secondaryHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10">{post.cta.secondaryLabel}</Link>
              )}
            </div>
          </div>
        )}

        <div className="max-w-none">{contentBlocks.slice(middleIndex)}</div>
      </article>

      {post.cta && (
        <section id="contato" className="mx-auto max-w-4xl px-6 py-8 md:px-8">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 px-8 py-10">
            <h2 className="text-2xl font-bold text-[#2f3453]">{post.cta.title}</h2>
            <p className="mt-3 text-base leading-7 text-slate-600">{post.cta.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={post.cta.primaryHref} className="inline-flex items-center justify-center rounded-xl bg-[#374b89] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90">{post.cta.primaryLabel}</Link>
              {showSecondaryCta && post.cta.secondaryLabel && post.cta.secondaryHref && (
                <Link href={post.cta.secondaryHref} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-[#374b89] hover:text-[#374b89]">{post.cta.secondaryLabel}</Link>
              )}
            </div>
          </div>
        </section>
      )}

      {relatedPosts.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-12 md:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#2f3453]">Continue lendo</h2>
            <p className="mt-2 text-slate-600">Mais conteúdos da mesma linha para aprofundar o tema.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedPosts.map((relatedPost) => (
              <article key={relatedPost.slug} className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <Link href={`/blog/${relatedPost.slug}`} className="relative block h-56 bg-slate-100">
                  <Image src={relatedPost.coverImage} alt={relatedPost.title} fill className="object-cover" />
                </Link>
                <div className="p-6">
                  <span className="rounded-full bg-[#374b89]/10 px-3 py-1 text-sm font-semibold text-[#374b89]">{relatedPost.category}</span>
                  <h3 className="mt-4 text-xl font-bold leading-snug text-[#2f3453]">
                    <Link href={`/blog/${relatedPost.slug}`} className="hover:text-[#374b89]">{relatedPost.title}</Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{relatedPost.excerpt}</p>
                  <div className="mt-5">
                    <Link href={`/blog/${relatedPost.slug}`} className="text-sm font-semibold text-[#374b89] hover:text-[#2f3453]">Ler artigo</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
