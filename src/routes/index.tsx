import { createFileRoute } from "@tanstack/react-router";
import heroImg from "@/assets/hero-interior.jpg";
import kitchenImg from "@/assets/work-kitchen.jpg";
import bedroomImg from "@/assets/work-bedroom.jpg";
import hallwayImg from "@/assets/work-hallway.jpg";
import workshopImg from "@/assets/workshop.jpg";

const WA_URL =
  "https://wa.me/6285868000012?text=Halo%20KCM%2C%20saya%20ingin%20konsultasi%20interior";
const PHONE = "0858-6800-0012";
const ADDRESS =
  "Jl. Kaliurang Km 12, Candi Winangun No.24, Sardonoharjo, Ngaglik, Sleman, DIY";

export const Route = createFileRoute("/")({
  component: Landing,
  head: () => ({
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "KCM Interior Design",
          telephone: "+62-858-6800-0012",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Jl. Kaliurang Km 12, Jl. Candi Winangun No.24, Turen",
            addressLocality: "Sardonoharjo, Ngaglik",
            addressRegion: "Daerah Istimewa Yogyakarta",
            postalCode: "55581",
            addressCountry: "ID",
          },
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.3",
            reviewCount: "29",
          },
          priceRange: "$$",
          areaServed: "Yogyakarta",
        }),
      },
    ],
  }),
});

function Landing() {
  return (
    <div className="min-h-dvh bg-background text-foreground">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-primary-foreground"
      >
        Lewati ke konten
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <TrustBar />
        <Services />
        <Showcase />
        <Process />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2" aria-label="KCM Interior Design">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground font-display text-sm">K</span>
          <span className="font-display text-lg tracking-tight">KCM Interior</span>
        </a>
        <nav aria-label="Utama" className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
          <a href="#layanan" className="hover:text-foreground transition">Layanan</a>
          <a href="#karya" className="hover:text-foreground transition">Karya</a>
          <a href="#proses" className="hover:text-foreground transition">Proses</a>
          <a href="#ulasan" className="hover:text-foreground transition">Ulasan</a>
          <a href="#faq" className="hover:text-foreground transition">FAQ</a>
        </nav>
        <a
          href={WA_URL}
          target="_blank"
          rel="noopener"
          className="inline-flex h-10 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition hover:opacity-90"
        >
          Konsultasi gratis
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid gap-12 pt-16 pb-20 md:pt-24 md:pb-28 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6 flex flex-col justify-center">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
            Workshop custom · Sleman, Yogyakarta
          </div>
          <h1 className="font-display text-[2.5rem] leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem]">
            Interior senyaman hotel,{" "}
            <span className="italic text-walnut">dikerjakan presisi.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            KCM Interior Design merancang dan memproduksi kitchen set, wardrobe,
            dan built-in furniture di workshop kami dengan
            material pilihan, sambungan rapi, dan hasil yang memuaskan.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition hover:opacity-90"
            >
              Minta penawaran
            </a>
            <a
              href="#karya"
              className="inline-flex h-12 items-center justify-center rounded-full border border-border bg-transparent px-6 text-sm font-medium text-foreground transition hover:bg-secondary"
            >
              Lihat karya kami
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8 max-w-md">
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Rating</dt>
              <dd className="mt-1 font-display text-2xl">4,3<span className="text-muted-foreground text-base">/5</span></dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Ulasan</dt>
              <dd className="mt-1 font-display text-2xl">29+</dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-wider text-muted-foreground">Basis</dt>
              <dd className="mt-1 font-display text-2xl">Jogja</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6">
          <div className="relative">
            <div className="absolute -inset-6 -z-10 rounded-3xl bg-walnut/10 blur-2xl" aria-hidden />
            <img
              src={heroImg}
              alt="Ruang tamu dengan built-in kayu walnut, dinding krem, dan pencahayaan alami"
              width={1600}
              height={1200}
              fetchPriority="high"
              className="w-full rounded-2xl object-cover shadow-[0_30px_80px_-30px_rgba(0,0,0,0.35)]"
            />
            <figcaption className="mt-3 text-xs text-muted-foreground">
              Built-in kabinet walnut · residensial Sleman
            </figcaption>
          </div>
        </div>
      </div>
    </section>
  );
}

function TrustBar() {
  const items = [
    "Kitchen set custom",
    "Wardrobe & walk-in",
    "TV & display cabinet",
    "Meja kerja & office",
    "Meja rias & vanity",
    "Backdrop & partisi",
  ];
  return (
    <section aria-label="Yang kami kerjakan" className="border-y border-border bg-secondary/50">
      <div className="container-page overflow-hidden py-5">
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-muted-foreground">
          {items.map((i) => (
            <span key={i} className="whitespace-nowrap">{i}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Services() {
  const services = [
    { title: "Kitchen set", body: "Layout ergonomis, engsel soft-close, finishing HPL / duco / veneer sesuai brief." },
    { title: "Wardrobe custom", body: "Dari sliding minimalis sampai walk-in closet. Interior modular, rapi sampai plafon." },
    { title: "Built-in furniture", body: "TV cabinet, rak buku, backdrop, meja rias sesuai bentuk ruang tanpa celah." },
    { title: "Interior komersial", body: "Kantor, klinik, cafe, dan retail. Dikerjakan bertahap agar operasional tetap jalan." },
  ];
  return (
    <section id="layanan" className="container-page py-24 md:py-32">
      <SectionHeader
        eyebrow="Layanan"
        title="4 Hal keunggulan kami."
        lead="Kami tidak jual barang jadi. Setiap unit diukur, digambar, dan diproduksi khusus untuk ruangan Anda."
      />
      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
        {services.map((s, i) => (
          <article key={s.title} className="bg-background p-8 md:p-10">
            <div className="mb-6 font-display text-sm text-muted-foreground">0{i + 1}</div>
            <h3 className="font-display text-2xl md:text-3xl">{s.title}</h3>
            <p className="mt-3 text-muted-foreground leading-relaxed">{s.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section id="karya" className="bg-secondary/40 py-24 md:py-32">
      <div className="container-page">
        <SectionHeader
          eyebrow="Karya"
          title="Detail sambungan yang presisi."
          lead="Beberapa proyek terbaru dari workshop kami di Ngaglik."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-6">
          <figure className="md:col-span-4 overflow-hidden rounded-2xl bg-background">
            <img src={kitchenImg} alt="Kitchen set walnut handleless dengan backsplash marmer" width={1200} height={1500} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <figcaption className="flex items-center justify-between px-5 py-4 text-sm">
              <span className="font-medium">Kitchen · Walnut handleless</span>
              <span className="text-muted-foreground">2025</span>
            </figcaption>
          </figure>
          <figure className="md:col-span-2 overflow-hidden rounded-2xl bg-background">
            <img src={bedroomImg} alt="Kamar tidur dengan wardrobe kayu full-height" width={1200} height={1500} loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="flex items-center justify-between px-5 py-4 text-sm">
              <span className="font-medium">Wardrobe · Full-height</span>
              <span className="text-muted-foreground">2025</span>
            </figcaption>
          </figure>
          <figure className="md:col-span-2 overflow-hidden rounded-2xl bg-background">
            <img src={hallwayImg} alt="Lorong dengan panel kayu dan lantai marmer bergaya hotel" width={1200} height={1500} loading="lazy" className="aspect-[3/4] w-full object-cover" />
            <figcaption className="flex items-center justify-between px-5 py-4 text-sm">
              <span className="font-medium">Hallway · Hotel-style panel</span>
              <span className="text-muted-foreground">2024</span>
            </figcaption>
          </figure>
          <figure className="md:col-span-4 overflow-hidden rounded-2xl bg-background">
            <img src={workshopImg} alt="Tukang mengerjakan sambungan kayu di workshop" width={1600} height={1000} loading="lazy" className="aspect-[16/10] w-full object-cover" />
            <figcaption className="flex items-center justify-between px-5 py-4 text-sm">
              <span className="font-medium">Workshop · Sardonoharjo</span>
              <span className="text-muted-foreground">Behind the scenes</span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    { n: "01", t: "Konsultasi & survey", b: "Kami datang mengukur, mendengar kebutuhan, dan menyepakati anggaran." },
    { n: "02", t: "Desain 3D & RAB", b: "Anda melihat ruang Anda sebelum dibangun. Revisi hingga pas." },
    { n: "03", t: "Produksi di workshop", b: "Dikerjakan di workshop kami, lebih bersih, lebih presisi." },
    { n: "04", t: "Instalasi & garansi", b: "Pemasangan rapi oleh tim internal. Garansi konstruksi setelah serah terima." },
  ];
  return (
    <section id="proses" className="container-page py-24 md:py-32">
      <SectionHeader
        eyebrow="Proses"
        title="Empat langkah, tanpa kejutan di tengah jalan."
        lead="Transparansi timeline dan biaya sejak konsultasi pertama."
      />
      <ol className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <li key={s.n} className="bg-background p-8">
            <div className="font-display text-brass text-sm">{s.n}</div>
            <h3 className="mt-4 font-display text-xl">{s.t}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.b}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Testimonials() {
  const reviews = [
    { quote: "Hasil interior rapi sesuai request, puas. Terima kasih, sukses selalu KCM team.", name: "Tri Agustina", meta: "Google Review" },
    { quote: "Keren. Hasilnya presisi, bagus, sesuai keinginan, gak pake lama. Good job.", name: "Ronni Rizald", meta: "Google Review" },
    { quote: "Hasil karya bagus, proses pengerjaan cepat, harga pun tak bikin kantong jebol.", name: "Pelanggan Google", meta: "Google Review" },
  ];
  return (
    <section id="ulasan" className="bg-primary text-primary-foreground py-24 md:py-32">
      <div className="container-page">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="text-xs uppercase tracking-[0.2em] text-primary-foreground/60">Ulasan</div>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl leading-[1.1]">
              4,3 dari 29 ulasan Google.
            </h2>
          </div>
          <a
            href="https://www.google.com/maps/search/KCM+Interior+Design+Sleman"
            target="_blank"
            rel="noopener"
            className="text-sm text-primary-foreground/70 underline underline-offset-4 hover:text-primary-foreground"
          >
            Baca semua ulasan →
          </a>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/5 p-7">
              <div aria-label="Rating 5 bintang" className="text-brass tracking-widest">★★★★★</div>
              <blockquote className="mt-4 text-primary-foreground/90 leading-relaxed">"{r.quote}"</blockquote>
              <figcaption className="mt-6 text-sm">
                <div className="font-medium">{r.name}</div>
                <div className="text-primary-foreground/50">{r.meta}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const items = [
    { q: "Berapa lama pengerjaan satu unit kitchen set?", a: "Rata-rata 3–5 minggu sejak desain di-approve, tergantung material dan finishing. Timeline pasti kami sepakati di awal." },
    { q: "Apakah bisa survey ke luar kota Jogja?", a: "Bisa. Kami rutin menerima proyek di Jogja, Magelang, Solo, Semarang, dan sekitarnya. Ongkos survey menyesuaikan lokasi." },
    { q: "Material apa saja yang biasa dipakai?", a: "Multipleks / MDF berkualitas dengan finishing HPL, duco, atau veneer kayu. Area basah pakai konstruksi tahan lembab." },
    { q: "Apakah harga bisa disesuaikan budget?", a: "Bisa. Kami bantu menyusun prioritas, mana yang harus premium, mana yang bisa disederhanakan tanpa mengorbankan hasil akhir." },
  ];
  return (
    <section id="faq" className="container-page py-24 md:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">FAQ</div>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl leading-[1.1]">Pertanyaan paling sering ditanyakan.</h2>
          <p className="mt-4 text-muted-foreground">
            Tidak menemukan jawabannya?{" "}
            <a href={WA_URL} target="_blank" rel="noopener" className="underline underline-offset-4">Tanya via WhatsApp</a>.
          </p>
        </div>
        <div className="lg:col-span-8">
          <dl className="divide-y divide-border rounded-2xl border border-border bg-background">
            {items.map((it) => (
              <details key={it.q} className="group p-6 md:p-7">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6">
                  <dt className="font-display text-lg text-foreground">{it.q}</dt>
                  <span aria-hidden className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border text-muted-foreground transition group-open:rotate-45">+</span>
                </summary>
                <dd className="mt-3 text-muted-foreground leading-relaxed">{it.a}</dd>
              </details>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="container-page pb-24 md:pb-32">
      <div className="relative overflow-hidden rounded-3xl bg-walnut px-8 py-16 text-paper md:px-16 md:py-24">
        <div className="relative max-w-2xl">
          <h2 className="font-display text-4xl leading-[1.05] sm:text-5xl md:text-6xl text-paper">
            Punya ruang yang ingin dibenahi?
          </h2>
          <p className="mt-5 text-paper/80 md:text-lg">
            Konsultasikan saja kepada kami.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={WA_URL}
              target="_blank"
              rel="noopener"
              className="inline-flex h-12 items-center justify-center rounded-full bg-paper px-6 text-sm font-medium text-ink transition hover:opacity-90"
            >
              Chat via WhatsApp
            </a>
            <a
              href={`tel:${PHONE.replace(/-/g, "")}`}
              className="inline-flex h-12 items-center justify-center rounded-full border border-paper/30 px-6 text-sm font-medium text-paper transition hover:bg-paper/10"
            >
              Telepon {PHONE}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground font-display text-sm">K</span>
            <span className="font-display text-lg">KCM Interior Design</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground leading-relaxed">
            Workshop interior & furniture custom di Sleman, Yogyakarta.
            Mengerjakan hunian dan komersial dengan standar hotel.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Kontak</div>
          <ul className="mt-4 space-y-2 text-sm">
            <li><a href={`tel:${PHONE.replace(/-/g, "")}`} className="hover:underline">{PHONE}</a></li>
            <li><a href={WA_URL} target="_blank" rel="noopener" className="hover:underline">WhatsApp</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Workshop</div>
          <address className="mt-4 not-italic text-sm text-muted-foreground leading-relaxed">{ADDRESS}</address>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div>© {new Date().getFullYear()} KCM Interior Design.</div>
          <div>Sleman · Yogyakarta · Indonesia</div>
        </div>
      </div>
    </footer>
  );
}

function SectionHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <div className="max-w-3xl">
      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{eyebrow}</div>
      <h2 className="mt-3 font-display text-3xl sm:text-4xl md:text-5xl leading-[1.05]">{title}</h2>
      {lead ? <p className="mt-4 text-muted-foreground md:text-lg leading-relaxed">{lead}</p> : null}
    </div>
  );
}
