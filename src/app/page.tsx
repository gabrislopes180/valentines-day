"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown, Heart, ChevronLeft, ChevronRight } from "lucide-react";

// ─── Floating Hearts Background ──────────────────────────────────────────────
function FloatingHearts() {
  const hearts = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 8,
    duration: 6 + Math.random() * 8,
    size: 10 + Math.random() * 22,
    opacity: 0.08 + Math.random() * 0.18,
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-[#f46aa6]"
          style={{ left: h.left, bottom: "-10%" }}
          animate={{
            y: [0, -window?.innerHeight * 1.2 || -900],
            opacity: [0, h.opacity, h.opacity, 0],
          }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Heart fill="#f46aa6" style={{ width: h.size, height: h.size }} />
        </motion.div>
      ))}
    </div>
  );
}

// ─── Fade-in wrapper ──────────────────────────────────────────────────────────
function FadeIn({
  children,
  delay = 0,
  direction = "up",
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  direction?: "up" | "left" | "right" | "none";
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const offsets = {
    up: { y: 48, x: 0 },
    left: { x: -48, y: 0 },
    right: { x: 48, y: 0 },
    none: { x: 0, y: 0 },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...offsets[direction] }}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Section Divider ──────────────────────────────────────────────────────────
function HeartDivider() {
  return (
    <div className="flex items-center justify-center gap-4 py-2">
      <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#f46aa6]/40" />
      <Heart className="text-[#f46aa6]" size={16} fill="#f46aa6" />
      <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#f46aa6]/40" />
    </div>
  );
}

// ─── Story Block ──────────────────────────────────────────────────────────────
function StoryBlock({
  index,
  tag,
  title,
  text,
  imageSrc,
  imageAlt,
}: {
  index: number;
  tag: string;
  title: string;
  text: string;
  imageSrc: string;
  imageAlt: string;
}) {
  const isEven = index % 2 === 0;
  return (
    <div
      className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-10 md:gap-16 py-12`}
    >
      <FadeIn direction={isEven ? "left" : "right"} className="w-full md:w-1/2">
        <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden shadow-xl ring-1 ring-[#f46aa6]/20">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#7B4F5E]/30 via-transparent to-transparent" />
        </div>
      </FadeIn>

      <FadeIn
        direction={isEven ? "right" : "left"}
        delay={0.1}
        className="w-full md:w-1/2 space-y-4"
      >
        <span className="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-[#f46aa6] bg-[#f46aa6]/10 px-3 py-1 rounded-full">
          {tag}
        </span>
        <h3 className="font-display text-3xl md:text-4xl text-[#3D2030]">
          {title}
        </h3>
        <p className="font-body text-[#7B4F5E]/80 leading-relaxed text-base md:text-lg">
          {text}
        </p>
      </FadeIn>
    </div>
  );
}

// ─── Gallery Card ─────────────────────────────────────────────────────────────
function GalleryCard({
  src,
  caption,
  span,
}: {
  src: string;
  caption: string;
  span?: string;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={`relative rounded-3xl overflow-hidden shadow-lg cursor-pointer ${span || ""}`}
      style={{ aspectRatio: span ? "16/9" : "1/1" }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Image
        src={src}
        alt={caption}
        fill
        className="object-cover transition-transform duration-700 ease-in-out"
        style={{ transform: hovered ? "scale(1.06)" : "scale(1)" }}
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div
        className={`absolute inset-0 bg-gradient-to-t from-[#3D2030]/70 via-transparent to-transparent transition-opacity duration-500 ${hovered ? "opacity-100" : "opacity-0"}`}
      />
      <AnimatePresence>
        {hovered && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.35 }}
            className="absolute bottom-4 left-4 right-4 text-white font-body text-sm italic text-center"
          >
            {caption}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Nap Card ─────────────────────────────────────────────────────────────────
function NapCard({ src, caption }: { src: string; caption: string }) {
  return (
    <div className="relative rounded-2xl overflow-hidden shadow-md group">
      <div className="aspect-square relative">
        <Image
          src={src}
          alt={caption}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-[#f46aa6]/10 group-hover:bg-[#f46aa6]/20 transition-colors duration-300" />
      </div>
      <div className="bg-white px-4 py-3">
        <p className="font-body text-sm text-[#7B4F5E]/80 italic text-center">
          {caption}
        </p>
      </div>
    </div>
  );
}

// ─── Carousel ────────────────────────────────────────────────────────────────
const napSlides = [
  {
    src: "/images/nap1.jpg",
    caption:
      "Dormindo no sofá às 14h. Era uma 'soneca rápida' de 5 minutos. São 17h.",
  },
  {
    src: "/images/nap2.jpg",
    caption:
      "Você me deixou extremamente empolgado pra ver esse filme, e no fim quem te contou ele fui eu",
  },
  {
    src: "/images/nap3.jpg",
    caption: "Modo avião ativado no meio do filme que ela mesma escolheu.",
  },
  {
    src: "/images/nap4.jpg",
    caption: "Nem o Thor escapou da sua soneca",
  },
];

function NapCarousel() {
  const [current, setCurrent] = useState(0);
  const prev = () =>
    setCurrent((c) => (c - 1 + napSlides.length) % napSlides.length);
  const next = () => setCurrent((c) => (c + 1) % napSlides.length);

  return (
    <div className="relative max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          <NapCard
            src={napSlides[current].src}
            caption={napSlides[current].caption}
          />
        </motion.div>
      </AnimatePresence>

      <button
        onClick={prev}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 bg-white shadow-md rounded-full p-2 text-[#f46aa6] hover:bg-[#f46aa6] hover:text-white transition-colors duration-200"
        aria-label="Anterior"
      >
        <ChevronLeft size={20} />
      </button>
      <button
        onClick={next}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 bg-white shadow-md rounded-full p-2 text-[#f46aa6] hover:bg-[#f46aa6] hover:text-white transition-colors duration-200"
        aria-label="Próximo"
      >
        <ChevronRight size={20} />
      </button>

      <div className="flex justify-center gap-2 mt-5">
        {napSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-[#f46aa6] w-5" : "bg-[#f46aa6]/30"}`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function ValentinesPage() {
  const storyRef = useRef<HTMLDivElement>(null);

  const scrollToStory = () => {
    storyRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Prevent SSR mismatch for floating hearts
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const storyBlocks = [
    {
      tag: "O começo de tudo",
      title: "O Encontro",
      text: "Foi numa festa de amigos em comum, uma daquelas noites sem roteiro definido. Chegamos no mesmo círculo, começamos a conversar sobre nada e sobre tudo, e antes que percebêssemos, todo mundo tinha ido embora e a gente ainda estava lá — no melhor papo do mundo, fingindo que não era hora de ir. Foi despretensioso, foi leve, e por isso foi exatamente certo.",
      imageSrc: "/images/encontro.jpg",
      imageAlt: "O encontro",
    },
    {
      tag: "O que foi construído",
      title: "A Construção",
      text: "Não foi fácil chegar até aqui. Teve incerteza, teve conversa difícil, teve os dois olhando pro mesmo abismo e perguntando: 'será?' As respostas não vieram de imediato — vieram devagar, nas mensagens longas, nas risadas que aliviavam a tensão, nos silêncios que não precisavam de palavras. O destino não nos empurrou; ele foi paciente enquanto a gente chegava por conta própria.",
      imageSrc: "/images/construcao.jpg",
      imageAlt: "A construção da relação",
    },
    {
      tag: "O momento mais especial",
      title: "O Pedido às 3h da Manhã",
      text: "Tinha começado como qualquer outra conversa de madrugada — com nós bêbados. A noite foi passando, e nós em nossas conversas profundas. Então, de repente, aconteceu: um pedido que não estava no roteiro de ninguém, mas que soou como a frase mais certa que já foi dita naquele horário. Espontâneo, tremido e inesquecível.",
      imageSrc: "/images/pedido.jpg",
      imageAlt: "O pedido às 3h da manhã",
    },
    {
      tag: "Nosso primeiro Dia dos Namorados",
      title: "Um Dia Inteiro Grudados",
      text: "Do café da manhã ao jantar — do jeito que a gente gosta. Troca de presentes com aquele nervosismo bom de quem quer acertar, passeio sem destino certo, risadas por qualquer coisa. E no fim da noite, uma mesa posta, uma japa que você gosta só um pouquinho, e a certeza silenciosa de que esse seria o primeiro de muitos dias assim.",
      imageSrc: "/images/dia1.jpg",
      imageAlt: "Primeiro Dia dos Namorados",
    },
  ];

  return (
    <>
      {/* ─── Google Fonts ─────────────────────────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&display=swap');

        :root {
          --blush: #FFF5F8;
          --rose: #f46aa6;
          --wine: #7B4F5E;
          --deep: #3D2030;
        }

        html { scroll-behavior: smooth; }
        body { background-color: var(--blush); }

        .font-cursive  { font-family: 'Great Vibes', cursive; }
        .font-display  { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-body     { font-family: 'Inter', system-ui, sans-serif; }

        ::selection { background: #f46aa640; }

        /* custom scrollbar */
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #FFF5F8; }
        ::-webkit-scrollbar-thumb { background: #f46aa660; border-radius: 999px; }
      `}</style>

      {/* ─── HERO ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/hero.jpg"
            alt="Foto principal"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#FFF5F8]/80 via-[#FFF5F8]/60 to-[#FFF5F8]" />
        </div>

        {/* Floating hearts */}
        {mounted && <FloatingHearts />}

        {/* Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-cursive text-[#f46aa6] text-2xl md:text-3xl mb-2">
              para a minha
            </p>
            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-light text-[#3D2030] leading-tight tracking-tight">
              Feliz segundo Dia dos Namorados
              <br />
              <span className="font-cursive text-5xl md:text-7xl lg:text-8xl text-[#f46aa6] block mt-2">
                nosso, princesinha
              </span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="font-body text-[#7B4F5E]/70 text-base md:text-lg mt-6 max-w-xl leading-relaxed"
          >
            Nosso Segundo juntos, com tudo que construímos juntos —<br />e mais
            uma vez chegamos aqui firmes.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            onClick={scrollToStory}
            className="mt-10 inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#f46aa6] text-white font-body font-medium text-sm tracking-wide shadow-lg shadow-[#f46aa6]/30 hover:bg-[#e0549a] hover:shadow-[#f46aa6]/50 hover:-translate-y-0.5 transition-all duration-300"
          >
            Nossa História
            <motion.span
              animate={{ y: [0, 5, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <ChevronDown size={18} />
            </motion.span>
          </motion.button>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FFF5F8] to-transparent z-10" />
      </section>

      {/* ─── NOSSA HISTÓRIA ────────────────────────────────────────────── */}
      <section
        ref={storyRef}
        className="relative bg-[#FFF5F8] px-6 md:px-12 lg:px-24 py-20 max-w-6xl mx-auto"
      >
        <FadeIn className="text-center mb-4">
          <p className="font-body text-xs tracking-[0.3em] uppercase text-[#f46aa6] font-semibold">
            De onde viemos
          </p>
        </FadeIn>
        <FadeIn delay={0.1} className="text-center mb-3">
          <h2 className="font-cursive text-5xl md:text-6xl text-[#3D2030]">
            Nossa História
          </h2>
        </FadeIn>
        <FadeIn delay={0.2} className="text-center mb-12">
          <HeartDivider />
        </FadeIn>

        <div className="divide-y divide-[#f46aa6]/10">
          {storyBlocks.map((block, i) => (
            <StoryBlock key={i} index={i} {...block} />
          ))}
        </div>
      </section>

      {/* ─── MOMENTOS MARCANTES ────────────────────────────────────────── */}
      <section className="bg-white py-20 px-6 md:px-12 lg:px-24">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-4">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#f46aa6] font-semibold">
              Guardados no coração
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="text-center mb-3">
            <h2 className="font-cursive text-5xl md:text-6xl text-[#3D2030]">
              Momentos Marcantes
            </h2>
          </FadeIn>
          <FadeIn delay={0.2} className="text-center mb-12">
            <HeartDivider />
            <p className="font-body text-[#7B4F5E]/60 text-sm max-w-sm mx-auto mt-4">
              Clica nas imagens
            </p>
          </FadeIn>

          <FadeIn>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div className="col-span-2 md:col-span-2">
                <GalleryCard
                  src="/images/gallery1.jpg"
                  caption="A primeira janta que fiz pra você - contra filé com batata rústica 💌"
                  span="col-span-2"
                />
              </div>
              <GalleryCard
                src="/images/gallery2.jpg"
                caption="Sua tão esperada formatura, com nós muito loucos."
              />
              <GalleryCard
                src="/images/gallery3.jpg"
                caption="A final apresentação do seu TCC e a tão esperada recuperação do meu notebook."
              />
              <div className="col-span-2 md:col-span-1">
                <GalleryCard
                  src="/images/gallery4.jpg"
                  caption="Dia do jantar surpresa de 6 meses nosso, que te fartei com um japones bem duvidoso (o thiago pereira tava fechadp)"
                />
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ─── COCHILOS ──────────────────────────────────────────────────── */}
      <section className="bg-[#FFF5F8] py-20 px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          <FadeIn className="text-center mb-4">
            <p className="font-body text-xs tracking-[0.3em] uppercase text-[#f46aa6] font-semibold">
              A série documental
            </p>
          </FadeIn>
          <FadeIn delay={0.1} className="text-center mb-3">
            <h2 className="font-cursive text-5xl md:text-6xl text-[#3D2030]">
              Seus Melhores Cochilos
            </h2>
          </FadeIn>
          <FadeIn delay={0.15} className="text-center mb-3">
            <HeartDivider />
          </FadeIn>
          <FadeIn delay={0.2} className="text-center mb-12">
            <p className="font-body text-[#7B4F5E]/70 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
              Existe uma habilidade rara, um talento nato que você possui em
              níveis que a ciência ainda não consegue explicar: o poder de{" "}
              <em>apagar</em> em qualquer superfície, horário, ou condição
              climática. Esta é uma homenagem ao dom mais subestimado do mundo.
              🏅
            </p>
            <p className="font-body text-[#f46aa6] text-sm mt-3 italic">
              (Todas as fotos foram tiradas com carinho e nenhum princesinha foi
              acordada durante a produção)
            </p>
          </FadeIn>

          <FadeIn>
            <NapCarousel />
          </FadeIn>
        </div>
      </section>

      {/* ─── FOOTER / DECLARAÇÃO FINAL ─────────────────────────────────── */}
      <footer className="relative bg-[#3D2030] overflow-hidden py-24 px-6">
        {/* background texture */}
        <div className="absolute inset-0 opacity-20">
          <Image
            src="/images/footer-bg.jpg"
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#3D2030]/60 to-[#3D2030]" />

        {/* Decorative floating hearts */}
        {mounted && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {Array.from({ length: 8 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-white/10"
                style={{
                  left: `${10 + i * 12}%`,
                  top: `${20 + (i % 3) * 25}%`,
                }}
                animate={{ y: [0, -12, 0], rotate: [0, 10, -10, 0] }}
                transition={{
                  duration: 4 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.3,
                }}
              >
                <Heart size={20 + i * 4} fill="currentColor" />
              </motion.div>
            ))}
          </div>
        )}

        <div className="relative z-10 max-w-3xl mx-auto text-center">
          {/* Final photo */}
          <FadeIn>
            <div className="relative w-40 h-40 md:w-52 md:h-52 mx-auto mb-10 rounded-full overflow-hidden ring-4 ring-[#f46aa6]/60 shadow-2xl">
              <Image
                src="/images/final.jpg"
                alt="Nós dois"
                fill
                className="object-cover"
                sizes="208px"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="font-cursive text-[#f46aa6] text-3xl mb-4">
              para sempre
            </p>
            <h2 className="font-display text-3xl md:text-5xl text-white font-light leading-snug mb-8">
              Obrigado por estar aqui.
            </h2>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="font-body text-white/70 text-base md:text-lg leading-loose max-w-2xl mx-auto">
              Tem dias que a vida aperta, que o cansaço fala mais alto, que os
              caminhos parecem difíceis demais. E em todos eles —{" "}
              <em className="text-[#f46aa6]">todos</em> — você esteve aqui. Com
              a mão que alcança a minha, com o olhar que não precisa de
              palavras, com a presença que me lembra que vale a pena. Obrigado
              por não ter desistido de mim quando eu quase desisti de mim mesmo.
              Obrigado por me apoiar quando eu ainda estava descobrindo o que eu
              era capaz de construir. O que eu mais quero é simples: que a gente
              continue sendo a gente — curiosos, sinceros, meio bagunçados — e
              que daqui a muitos anos, com o cabelo branco e muito mais história
              pra contar, a gente ainda se olhe e gargalhe de dar risada.
            </p>
          </FadeIn>

          <FadeIn delay={0.3}>
            <div className="mt-12 flex flex-col items-center gap-3">
              <HeartDivider />
              <p className="font-cursive text-[#f46aa6] text-4xl mt-2">
                com amor ♡
              </p>
            </div>
          </FadeIn>
        </div>
      </footer>
    </>
  );
}
