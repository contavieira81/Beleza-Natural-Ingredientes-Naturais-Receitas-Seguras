/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  HelpCircle,
  AlertTriangle,
  Leaf,
  Flower2,
  BookOpen,
  ListOrdered,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Smile,
  Check,
  Info,
  FlaskConical,
  Timer,
  Ban,
  Heart,
  CheckCircle2,
  Star,
  ChevronDown,
} from 'lucide-react';
import {
  ASSETS,
  BONUSES,
  CATEGORIES,
  CHECKOUT_URL,
  DISCLAIMER_ITEMS,
  FAQ_ITEMS,
  FOR_YOU_ITEMS,
  GUIDE_FEATURES,
  INSIDE_PREVIEWS,
  MARQUEE_INGREDIENTS,
  OFFER_INCLUDES,
  PAIN_POINTS,
  REVIEWS,
  SAFETY_PILLARS,
  type CategoryCard,
  type GuideFeature,
  type PainPointItem,
  type ReviewItem,
  type SafetyPillar,
} from './data/ebookData';
import {
  IngredientIllustration,
  InsidePageMockup,
  SafeImage,
} from './components/BotanicalVisuals';
import { RecipePreviewModal } from './components/RecipePreviewModal';
import { VslBanner } from './components/VslBanner';
import { trackInitiateCheckout } from './utils/metaPixel';

function renderPainIcon(icon: PainPointItem['icon']) {
  switch (icon) {
    case 'help':
      return <HelpCircle className="mb-6 h-9 w-9 text-tertiary" aria-hidden="true" />;
    case 'warning':
      return <AlertTriangle className="mb-6 h-9 w-9 text-tertiary" aria-hidden="true" />;
    case 'eco':
      return <Leaf className="mb-6 h-9 w-9 text-tertiary" aria-hidden="true" />;
  }
}

function renderFeatureIcon(icon: GuideFeature['icon']) {
  const cls = 'h-7 w-7 shrink-0 text-primary';
  switch (icon) {
    case 'spa':
      return <Flower2 className={cls} aria-hidden="true" />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
    case 'list':
      return <ListOrdered className={cls} aria-hidden="true" />;
    case 'self':
      return <HeartHandshake className={cls} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
  }
}

function renderSafetyIcon(icon: SafetyPillar['icon']) {
  const cls = 'h-7 w-7';
  switch (icon) {
    case 'science':
      return <FlaskConical className={cls} aria-hidden="true" />;
    case 'timer':
      return <Timer className={cls} aria-hidden="true" />;
    case 'block':
      return <Ban className={cls} aria-hidden="true" />;
    case 'favorite':
      return <Heart className={cls} aria-hidden="true" />;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryCard | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const [reviewFilter, setReviewFilter] = useState<
    'Todos' | ReviewItem['category']
  >('Todos');

  const filteredReviews =
    reviewFilter === 'Todos'
      ? REVIEWS
      : REVIEWS.filter((r) => r.category === reviewFilter);

  const openCategoryById = (categoryId: string) => {
    const found = CATEGORIES.find((c) => c.id === categoryId) ?? CATEGORIES[0];
    setSelectedCategory(found);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-background text-on-surface">
      {/* Sticky Header — strict 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-outline-variant/20 bg-background/85 backdrop-blur-md">
        <nav
          aria-label="Navegação principal"
          className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4"
        >
          <a
            href="#top"
            className="font-display text-xl italic text-primary whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            Beleza Natural
          </a>

          <div className="hidden items-center gap-8 text-sm text-on-surface-variant md:flex">
            <a
              href="#about"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-primary hover:underline hover:underline-offset-4"
            >
              O guia
            </a>
            <a
              href="#receitas"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-primary hover:underline hover:underline-offset-4"
            >
              Receitas
            </a>
            <a
              href="#avaliacoes"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-primary hover:underline hover:underline-offset-4"
            >
              Avaliações
            </a>
            <a
              href="#offer"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-primary hover:underline hover:underline-offset-4"
            >
              Oferta
            </a>
            <a
              href="#faq"
              className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-primary hover:underline hover:underline-offset-4"
            >
              Dúvidas
            </a>
          </div>

          <a
            href={CHECKOUT_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={trackInitiateCheckout}
            className="rounded-xl bg-primary px-5 py-2.5 text-xs font-semibold tracking-[0.12em] text-on-primary transition-transform duration-150 hover:scale-[1.03] active:scale-95 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            QUERO O E-BOOK
          </a>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <section id="top" className="section-y px-6">
          <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2 lg:gap-16">
            <div className="space-y-7">
              <p className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase">
                Volume 2 · Edição Digital
              </p>

              <h1 className="font-display text-5xl leading-[1.05] text-primary md:text-6xl text-balance">
                Autocuidado simples, natural e possível todos os dias.
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant">
                50 receitas caseiras testadas para rosto, corpo, mãos e lábios — com
                ingredientes acessíveis e orientações de segurança claras.
              </p>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="#offer"
                  className="rounded-xl bg-tertiary px-8 py-4 text-sm font-semibold tracking-[0.12em] text-on-tertiary shadow-lg shadow-tertiary/20 transition-transform duration-150 hover:scale-[1.02] active:scale-95 whitespace-nowrap shrink-0"
                >
                  QUERO ACESSAR O E-BOOK
                </a>
                <a
                  href="#about"
                  className="text-sm text-on-surface-variant underline underline-offset-4 transition-colors hover:text-primary whitespace-nowrap shrink-0"
                >
                  Conhecer o guia
                </a>
              </div>
            </div>

            <div className="relative hidden md:block">
              <div
                aria-hidden="true"
                className="absolute inset-0 -rotate-3 rounded-3xl bg-secondary/10"
              />
              <SafeImage
                src={ASSETS.hero}
                alt="Mulher sorrindo segurando o pote Beleza Natural Vol. 2, edição de luxo"
                loading="eager"
                className="card-shadow relative aspect-[4/3] w-full rounded-3xl object-cover"
              />
            </div>
          </div>

          <VslBanner />
        </section>

        {/* Pain Points Section */}
        <section className="section-y bg-surface-container-low">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="mx-auto mb-6 max-w-3xl font-display text-4xl text-primary text-balance">
              Cuidar da pele não precisa ser complicado.
            </h2>
            <p className="mx-auto mb-16 max-w-2xl text-lg text-on-surface-variant">
              Muitas vezes nos perdemos em rotinas de 10 passos ou receitas caseiras
              sem embasamento. A simplicidade é a chave para uma pele saudável.
            </p>

            <div className="grid gap-8 md:grid-cols-3 text-left md:text-center">
              {PAIN_POINTS.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col items-start md:items-center rounded-2xl border border-outline-variant/20 bg-surface p-10 transition-colors duration-200 hover:border-primary/30"
                >
                  {renderPainIcon(item.icon)}
                  <h3 className="mb-4 font-display text-2xl text-primary">
                    {item.title}
                  </h3>
                  <p className="text-on-surface-variant leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>

            <p className="mt-16 font-display text-2xl italic text-primary">
              &ldquo;Foi por isso que criámos este guia.&rdquo;
            </p>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="section-y px-6">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-16 md:flex-row">
            <div className="flex-1 space-y-6">
              <h2 className="font-display text-4xl text-primary md:text-5xl text-balance">
                Conheça o Beleza Natural
              </h2>
              <p className="text-lg leading-relaxed text-on-surface-variant">
                Este não é apenas um livro de receitas. É um manifesto por um
                autocuidado mais consciente, equilibrado e gentil. No Volume 2,
                aprofundamos a ciência dos ingredientes naturais para entregar
                resultados reais sem comprometer a segurança da sua pele.
              </p>

              <div className="flex gap-4 pt-4">
                <div className="flex flex-col items-center rounded-xl bg-primary-container px-6 py-4 text-on-primary-container tabular-nums">
                  <span className="font-display text-3xl">50</span>
                  <span className="text-[10px] font-semibold tracking-[0.18em]">
                    RECEITAS
                  </span>
                </div>
                <div className="flex flex-col items-center rounded-xl bg-secondary-container px-6 py-4 text-on-secondary-container tabular-nums">
                  <span className="font-display text-3xl">V.2</span>
                  <span className="text-[10px] font-semibold tracking-[0.18em]">
                    EDIÇÃO
                  </span>
                </div>
              </div>
            </div>

            <div className="relative flex-1 w-full">
              <div
                aria-hidden="true"
                className="absolute inset-0 -rotate-3 rounded-3xl bg-secondary/5"
              />
              <div className="card-shadow relative rounded-3xl border border-outline-variant/30 bg-surface p-6 md:p-8">
                <SafeImage
                  src={ASSETS.bookMockup}
                  alt="Livro Beleza Natural em ângulo 3/4 sobre superfície de mármore"
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Guide Features Section */}
        <section className="section-y bg-surface-container">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mb-16 text-center font-display text-4xl text-primary text-balance">
              Tudo o que você precisa para começar
            </h2>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {GUIDE_FEATURES.map((feat) => (
                <div
                  key={feat.id}
                  className="flex gap-5 rounded-2xl bg-surface p-8 transition-transform duration-200 hover:-translate-y-1"
                >
                  {renderFeatureIcon(feat.icon)}
                  <div>
                    <h3 className="mb-2 font-display text-xl text-primary">
                      {feat.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-on-surface-variant">
                      {feat.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4 Category Cards Section */}
        <section id="receitas" className="section-y px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase">
                  Capítulos do Guia
                </p>
                <h2 className="mt-2 font-display text-4xl text-primary text-balance">
                  50 receitas divididas por cuidado
                </h2>
              </div>
              <p className="text-sm text-on-surface-variant">
                Toque em uma categoria para ler uma amostra gratuita.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className="group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  <SafeImage
                    src={cat.img}
                    alt={cat.alt}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/30 to-transparent p-6">
                    <h3 className="font-display text-xl tracking-wide text-on-primary">
                      {cat.name}
                    </h3>
                    <p className="text-sm text-on-primary/85 tabular-nums">
                      {cat.count}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Infinite Marquee Ingredients Strip */}
        <div className="overflow-hidden bg-surface-container-high py-12">
          <div className="flex w-max animate-marquee items-center gap-16 whitespace-nowrap px-6">
            {[...MARQUEE_INGREDIENTS, ...MARQUEE_INGREDIENTS].map((ing, idx) => (
              <div key={`${ing.id}-${idx}`} className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-surface">
                  <IngredientIllustration id={ing.id} />
                </div>
                <span className="font-display text-2xl italic text-primary opacity-75">
                  {ing.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Look Inside Section */}
        <section className="section-y overflow-hidden bg-surface">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="mb-12 text-center font-display text-4xl text-primary text-balance">
              Dê uma olhadinha por dentro
            </h2>
            <div className="flex flex-col items-center justify-center gap-10 md:flex-row md:gap-8">
              {INSIDE_PREVIEWS.map((preview) => (
                <InsidePageMockup
                  key={preview.id}
                  preview={preview}
                  onSelect={() => openCategoryById(preview.categoryId)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Target Audience & Disclaimer Section */}
        <section className="section-y px-6">
          <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2">
            <div className="rounded-3xl bg-surface-container p-10 md:p-12">
              <h3 className="mb-8 flex items-center gap-3 font-display text-2xl text-primary">
                <Smile className="h-7 w-7 shrink-0 text-secondary" aria-hidden="true" />
                <span>Este guia é para você se:</span>
              </h3>
              <ul className="space-y-6">
                {FOR_YOU_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-4">
                    <Check
                      className="mt-1 h-5 w-5 shrink-0 text-secondary"
                      aria-hidden="true"
                    />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-outline-variant/30 bg-surface p-10 md:p-12">
              <h3 className="mb-8 flex items-center gap-3 font-display text-2xl text-primary">
                <Info className="h-7 w-7 shrink-0 text-error" aria-hidden="true" />
                <span>Informação Importante</span>
              </h3>
              <p className="mb-6 text-on-surface-variant leading-relaxed">
                Este guia possui caráter exclusivamente educativo e informativo.
              </p>
              <ul className="space-y-4 text-sm text-on-surface-variant">
                {DISCLAIMER_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Safety Knowledge Dark Botanical Section */}
        <section className="section-y bg-primary text-on-primary">
          <div className="mx-auto max-w-6xl px-6 text-center">
            <h2 className="mb-6 font-display text-4xl text-balance">
              Beleza natural também exige conhecimento.
            </h2>

            <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {SAFETY_PILLARS.map((pillar) => (
                <div key={pillar.id} className="space-y-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-on-primary/10">
                    {renderSafetyIcon(pillar.icon)}
                  </div>
                  <h3 className="font-display text-xl">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed opacity-85">
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section id="avaliacoes" className="section-y bg-surface-container-low px-6">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="space-y-3">
                <p className="text-xs font-semibold tracking-[0.18em] text-secondary uppercase">
                  Avaliações Reais
                </p>
                <h2 className="font-display text-4xl text-primary md:text-5xl text-balance">
                  Quem já transformou a rotina
                </h2>
                <div className="flex flex-wrap items-center gap-3 text-sm text-on-surface-variant tabular-nums">
                  <div className="flex items-center gap-0.5 text-tertiary" aria-label="Avaliação média 4,9 de 5 estrelas">
                    <Star className="h-4 w-4 fill-tertiary" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-tertiary" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-tertiary" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-tertiary" aria-hidden="true" />
                    <Star className="h-4 w-4 fill-tertiary" aria-hidden="true" />
                  </div>
                  <span className="font-semibold text-primary">4,9 de 5 estrelas</span>
                  <span aria-hidden="true">·</span>
                  <span>Mais de 340 leitores em Angola, Brasil e Portugal</span>
                </div>
              </div>

              <div
                role="group"
                aria-label="Filtrar avaliações por categoria"
                className="flex flex-wrap items-center gap-1 rounded-xl bg-surface-container-high p-1 self-start md:self-auto"
              >
                {(['Todos', 'Rosto', 'Corpo', 'Mãos & Lábios'] as const).map(
                  (tab) => {
                    const active = reviewFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setReviewFilter(tab)}
                        className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                          active
                            ? 'bg-surface text-primary shadow-sm'
                            : 'text-on-surface-variant hover:text-primary'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-2xl border border-outline-variant/20 bg-surface p-8 transition-colors duration-200 hover:border-primary/30"
                >
                  <div>
                    <div className="flex items-center gap-4">
                      <SafeImage
                        src={review.avatar}
                        alt={review.alt}
                        className="h-14 w-14 shrink-0 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <h3 className="truncate font-display text-xl text-primary">
                          {review.name}
                        </h3>
                        <p className="truncate text-xs text-on-surface-variant">
                          {review.location} · {review.skinProfile}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 flex items-center gap-2">
                      <div className="flex items-center gap-0.5 text-tertiary" aria-hidden="true">
                        <Star className="h-3.5 w-3.5 fill-tertiary" />
                        <Star className="h-3.5 w-3.5 fill-tertiary" />
                        <Star className="h-3.5 w-3.5 fill-tertiary" />
                        <Star className="h-3.5 w-3.5 fill-tertiary" />
                        <Star className="h-3.5 w-3.5 fill-tertiary" />
                      </div>
                      <span className="text-xs font-semibold text-primary tabular-nums">
                        {review.rating}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-on-surface-variant">
                      &ldquo;{review.comment}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 border-t border-outline-variant/20 pt-4 text-xs text-on-surface-variant">
                    <span className="font-medium text-primary">
                      {review.favoriteRecipe}
                    </span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span className="tabular-nums">{review.duration}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Main Offer Card */}
        <section id="offer" className="section-y px-6">
          <div className="mx-auto max-w-3xl overflow-hidden rounded-[40px] bg-surface-container-high shadow-2xl">
            <div className="bg-primary p-10 text-center text-on-primary md:p-12">
              <h2 className="mb-4 font-display text-3xl md:text-4xl text-balance">
                Leve o guia completo de Beleza Natural
              </h2>
              <p className="opacity-85">
                Invista em você e na saúde da sua pele hoje mesmo.
              </p>
            </div>

            <div className="p-8 md:p-12">
              <div className="flex flex-col items-center gap-10 md:flex-row md:gap-12">
                <div className="w-full flex-1">
                  <ul className="space-y-4">
                    {OFFER_INCLUDES.map((item) => (
                      <li key={item.text} className="flex items-center gap-3">
                        {item.highlight ? (
                          <Star
                            className="h-5 w-5 shrink-0 text-tertiary"
                            aria-hidden="true"
                          />
                        ) : (
                          <CheckCircle2
                            className="h-5 w-5 shrink-0 text-tertiary"
                            aria-hidden="true"
                          />
                        )}
                        <span className={item.highlight ? 'font-bold' : ''}>
                          {item.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="w-full flex-1 border-t border-outline-variant/30 pt-10 text-center md:border-l md:border-t-0 md:pl-10 md:pt-0">
                  <p className="text-sm text-on-surface-variant line-through tabular-nums">
                    De 5.000 Kz
                  </p>
                  <p className="mt-2 font-display text-5xl text-primary tabular-nums">
                    2.000 Kz
                  </p>
                  <p className="mt-2 text-xs text-on-surface-variant">
                    Pagamento único · Sem mensalidades
                  </p>
                  <a
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={trackInitiateCheckout}
                    className="mt-8 block w-full rounded-xl bg-tertiary py-5 text-center text-sm font-semibold tracking-[0.12em] text-on-tertiary shadow-lg shadow-tertiary/20 transition-transform duration-150 hover:scale-[1.02] active:scale-95"
                  >
                    QUERO COMPRAR O E-BOOK
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Bonuses Section */}
        <section className="px-6 pb-20 md:pb-28">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
            {BONUSES.map((bonus) => (
              <div
                key={bonus.code}
                className="rounded-2xl border border-tertiary/25 bg-surface p-8"
              >
                <p className="text-[11px] font-semibold tracking-[0.16em] text-tertiary uppercase">
                  {bonus.code}
                </p>
                <h3 className="mb-4 mt-2 font-display text-2xl text-primary">
                  {bonus.title}
                </h3>
                <p className="text-sm leading-relaxed text-on-surface-variant">
                  {bonus.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="section-y bg-surface-container-low px-6">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-12 text-center font-display text-4xl text-primary text-balance">
              Perguntas Frequentes
            </h2>

            <div className="space-y-4">
              {FAQ_ITEMS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={faq.question}
                    className="rounded-xl border border-outline-variant/30 bg-surface"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 p-6 text-left font-display text-lg text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 text-on-surface-variant leading-relaxed">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final Call to Action Banner */}
        <section className="relative section-y overflow-hidden px-6">
          <div className="absolute inset-0 z-0">
            <SafeImage
              src={ASSETS.rosto}
              alt="Mulher sorrindo com pele radiante em um momento de tranquilidade"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-primary/70 backdrop-blur-[2px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-4xl text-center text-on-primary">
            <h2 className="mx-auto mb-8 max-w-2xl font-display text-4xl md:text-5xl text-balance">
              Sua rotina de autocuidado pode começar hoje.
            </h2>
            <a
              href={CHECKOUT_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={trackInitiateCheckout}
              className="inline-block rounded-xl bg-surface px-10 py-5 text-sm font-semibold tracking-[0.12em] text-primary shadow-2xl transition-colors duration-150 hover:bg-surface-container-high md:px-12 md:py-6"
            >
              QUERO O MEU E-BOOK AGORA
            </a>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-outline-variant/20 bg-surface px-6 py-12">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-on-surface-variant md:flex-row">
          <span className="font-display text-lg italic text-primary">
            Beleza Natural
          </span>
          <p>© 2026 Beleza Natural. Conteúdo educativo e informativo.</p>
        </div>
      </footer>

      {/* Interactive Recipe Sample Modal */}
      <RecipePreviewModal
        category={selectedCategory}
        onClose={() => setSelectedCategory(null)}
      />
    </div>
  );
}
