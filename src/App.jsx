import React, { useState } from "react";
import {
  ArrowUpRight, Check, Clock3, Instagram, MapPin, Menu, MessageCircle,
  ShieldCheck, Sparkles, Star, WashingMachine, X, ChevronDown
} from "lucide-react";

const WHATSAPP_NUMBER = "6285794422237"; // Ganti dengan nomor WhatsApp bisnis, format internasional tanpa +
const BUSINESS_ADDRESS = "Isi alamat outlet atau area layanan Anda";
const INSTAGRAM_URL = "https://instagram.com/"; // Ganti dengan akun Instagram bisnis

const services = [
  { name: "Fast Clean", time: "1–2 hari", price: "Mulai Rp25.000", desc: "Pembersihan bagian luar sepatu untuk perawatan rutin.", tag: "Perawatan ringan" },
  { name: "Deep Clean", time: "2–3 hari", price: "Mulai Rp40.000", desc: "Pembersihan menyeluruh pada upper, midsole, outsole, dan bagian dalam.", tag: "Paling diminati", featured: true },
  { name: "Unyellowing", time: "3–5 hari", price: "Mulai Rp50.000", desc: "Perawatan khusus untuk membantu mengurangi tampilan kekuningan pada bagian tertentu.", tag: "Perawatan khusus" },
];

const steps = [
  ["01", "Hubungi Sikat.", "Ceritakan jenis sepatu dan layanan yang Anda butuhkan."],
  ["02", "Serahkan sepatu", "Antarkan ke outlet atau diskusikan opsi penjemputan."],
  ["03", "Kami bersihkan", "Sepatu ditangani sesuai kebutuhan material dan kondisinya."],
  ["04", "Sepatu siap", "Ambil kembali sepatu Anda dan nikmati tampilannya yang lebih bersih."],
];

const faqs = [
  ["Berapa lama proses pencucian?", "Estimasi bergantung pada jenis layanan dan kondisi sepatu. Hubungi kami untuk estimasi sebelum pemesanan."],
  ["Apakah semua jenis sepatu bisa dicuci?", "Kami akan memeriksa material dan kondisi sepatu terlebih dahulu untuk menentukan metode perawatan yang sesuai."],
  ["Bagaimana cara memesan?", "Tekan tombol WhatsApp, kirim detail sepatu, lalu tim Sikat. akan membantu proses pemesanan."],
  ["Apakah noda atau warna menguning pasti hilang?", "Hasil dapat berbeda tergantung material, usia noda, dan kondisi sepatu. Kami tidak menjanjikan hasil 100% untuk setiap kasus."],
];

function waLink(message = "Halo Langkah Segar., saya ingin bertanya tentang layanan cuci sepatu.") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

function Logo({ light = false }) {
  return <a className={`logo ${light ? "logo-light" : ""}`} href="#home" aria-label="Langkah Segar home">
    <span>Langkah Segar<span className="logo-dot">.</span></span>
    <small>SHOES CLEANING</small>
  </a>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: "", service: "Deep Clean", shoe: "", note: "" });

  const submitBooking = (e) => {
    e.preventDefault();
    const msg = `Halo Langkah Segar., saya ingin konsultasi/pesan layanan.\nNama: ${form.name}\nLayanan: ${form.service}\nJenis sepatu: ${form.shoe || "-"}\nCatatan: ${form.note || "-"}`;
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return <>
    <header className="header">
      <div className="container nav-wrap">
        <Logo />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Buka menu">{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {["Layanan", "Cara Kerja", "Tentang", "FAQ"].map((item, i) =>
            <a key={item} href={["#layanan", "#cara-kerja", "#tentang", "#faq"][i]} onClick={() => setMenuOpen(false)}>{item}</a>
          )}
          <a className="nav-cta" href={waLink("Halo Langkah Segar., saya ingin konsultasi layanan cuci sepatu.")} target="_blank" rel="noreferrer">Pesan sekarang <ArrowUpRight size={16}/></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-glow"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"></span> SHOES CLEANING & CARE</div>
            <h1>Sepatu bersih,<br/><span>langkah lebih</span><br/>percaya diri.</h1>
            <p className="hero-desc">Rawat sepatu kesayangan dengan layanan pembersihan yang praktis dan penuh perhatian. Tinggal hubungi Sikat., kami bantu dari awal.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Konsultasi via WhatsApp</a>
              <a className="text-link" href="#layanan">Lihat layanan <ArrowUpRight size={16}/></a>
            </div>
            <div className="hero-proof">
              <div className="proof-icon"><ShieldCheck size={19}/></div>
              <div><b>Perawatan sesuai material</b><span>Setiap sepatu punya kebutuhan berbeda.</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top"><span className="visual-label">FRESH LOOK, EVERY STEP</span><span className="visual-spark">✳</span></div>
              <div className="shoe-stage">
                <div className="shoe-shadow"></div>
                <svg className="shoe-art" viewBox="0 0 620 390" role="img" aria-label="Ilustrasi sepatu putih bersih">
                  <defs>
                    <linearGradient id="upper" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#dcecff"/></linearGradient>
                    <linearGradient id="sole" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#b9d8f7"/></linearGradient>
                  </defs>
                  <path d="M76 247 C130 229 171 174 220 111 C244 80 277 66 315 91 L407 157 C445 185 489 194 536 209 C571 220 588 244 581 269 C575 291 550 306 508 308 L135 308 C91 308 55 287 59 266 C61 256 66 251 76 247Z" fill="url(#upper)" stroke="#9fc9f5" strokeWidth="5"/>
                  <path d="M60 268 C119 285 174 277 238 278 L575 269 C570 299 546 322 505 324 L129 324 C83 324 56 304 60 268Z" fill="url(#sole)" stroke="#8bbbe9" strokeWidth="5"/>
                  <path d="M221 112 C250 129 284 152 317 181 C341 203 370 219 402 227" fill="none" stroke="#b7d7f7" strokeWidth="5"/>
                  <path d="M245 123 L303 166 M226 146 L284 187 M208 169 L266 207 M190 192 L248 225" stroke="#0d6efd" strokeWidth="9" strokeLinecap="round"/>
                  <path d="M307 95 C330 125 354 151 388 175" fill="none" stroke="#c5e0fa" strokeWidth="5"/>
                  <path d="M89 286 C202 299 404 293 551 282" fill="none" stroke="#d1e6fb" strokeWidth="4"/>
                  <circle cx="491" cy="104" r="31" fill="#e4f3ff"/><circle cx="491" cy="104" r="13" fill="#7dd3fc"/>
                  <path d="M513 69 l8 -16 8 16 16 8 -16 8 -8 16 -8 -16 -16 -8z" fill="#0d6efd" opacity=".8"/>
                </svg>
                <span className="floating-chip"><Sparkles size={15}/> Clean care, fresh steps</span>
              </div>
              <div className="visual-bottom"><span>SIKAT. STANDARD</span><span>01 / CLEAN CARE</span></div>
            </div>
            <div className="blue-orb orb-one"></div><div className="blue-orb orb-two"></div>
          </div>
        </div>
        <div className="container hero-bottom"><span>CARE FOR YOUR FAVORITE PAIR</span><span className="scroll-line"></span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>

      <section className="trust-strip">
        <div className="container trust-inner">
          <div><ShieldCheck/><span><b>Perawatan penuh perhatian</b><small>Menyesuaikan material sepatu</small></span></div>
          <div><Clock3/><span><b>Estimasi transparan</b><small>Informasi waktu sebelum proses</small></span></div>
          <div><MessageCircle/><span><b>Mudah dihubungi</b><small>Konsultasi langsung via WhatsApp</small></span></div>
        </div>
      </section>

      <section className="section services-section" id="layanan">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow">OUR SERVICES</div><h2>Perawatan yang<br/><span>pas untuk sepatumu.</span></h2></div>
            <p>Dari perawatan rutin hingga pembersihan lebih menyeluruh, pilih layanan sesuai kebutuhan sepatu Anda.</p>
          </div>
          <div className="service-grid">
            {services.map((s, i) => <article className={`service-card ${s.featured ? "featured" : ""}`} key={s.name}>
              <div className="service-card-top"><span className="service-number">0{i+1}</span>{s.featured && <span className="popular">PILIHAN FAVORIT</span>}</div>
              <div className="service-icon"><WashingMachine size={24}/></div>
              <h3>{s.name}</h3><p>{s.desc}</p>
              <div className="service-meta"><span><Clock3 size={15}/> {s.time}</span><span>{s.tag}</span></div>
              <div className="service-price">{s.price}</div>
              <a href={waLink(`Halo Langkah Segar., saya tertarik dengan layanan ${s.name}. Bisa minta informasi lebih lanjut?`)} target="_blank" rel="noreferrer" className="service-link">Tanya layanan <ArrowUpRight size={17}/></a>
            </article>)}
          </div>
          <p className="price-note">*Harga dan estimasi di atas merupakan contoh awal. Silakan sesuaikan dengan daftar harga resmi Sikat.</p>
        </div>
      </section>

      <section className="process-section section" id="cara-kerja">
        <div className="container process-grid">
          <div className="process-intro"><div className="eyebrow eyebrow-light">SIMPLE PROCESS</div><h2>Semudah itu<br/><span>merawat sepatu.</span></h2><p>Mulai dari konsultasi sampai sepatu siap digunakan kembali. Tim Sikat. akan membantu setiap langkahnya.</p><a className="btn btn-white" href={waLink()} target="_blank" rel="noreferrer">Mulai konsultasi <ArrowUpRight size={17}/></a></div>
          <div className="steps">
            {steps.map(([n, title, desc]) => <div className="step" key={n}><span className="step-no">{n}</span><div><h3>{title}</h3><p>{desc}</p></div><Check className="step-check" size={19}/></div>)}
          </div>
        </div>
      </section>

      <section className="section about-section" id="tentang">
        <div className="container about-grid">
          <div className="about-art"><div className="about-big">S<span>.</span></div><div className="about-caption">FRESH<br/>CLEAN<br/>SIMPLE.</div><div className="about-circle"></div></div>
          <div className="about-copy"><div className="eyebrow">WHY SIKAT.</div><h2>Sepatu favoritmu<br/>layak dirawat <span>dengan baik.</span></h2><p>Sikat. hadir untuk membantu menjaga kebersihan dan kenyamanan sepatu yang menemani aktivitas sehari-hari. Kami percaya perawatan yang tepat dimulai dari perhatian pada detail.</p><div className="about-points"><div><Star/><span><b>Detail matters</b><small>Memperhatikan kondisi dan material sepatu.</small></span></div><div><ShieldCheck/><span><b>Care first</b><small>Mengutamakan metode perawatan yang sesuai.</small></span></div></div></div>
        </div>
      </section>

      <section className="section faq-section" id="faq">
        <div className="container faq-grid">
          <div><div className="eyebrow">GOOD TO KNOW</div><h2>Punya pertanyaan?<br/><span>Kami siap bantu.</span></h2><p>Belum yakin layanan mana yang cocok? Ceritakan kondisi sepatumu kepada kami.</p><a className="text-link" href={waLink("Halo Langkah Segar., saya ingin bertanya tentang layanan.")} target="_blank" rel="noreferrer">Tanya tim Sikat. <ArrowUpRight size={16}/></a></div>
          <div className="faq-list">{faqs.map(([q, a], i) => <div className={`faq-item ${openFaq === i ? "faq-active" : ""}`} key={q}><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)}><span>{q}</span><ChevronDown size={19}/></button>{openFaq === i && <p>{a}</p>}</div>)}</div>
        </div>
      </section>

      <section className="cta-section"><div className="container cta-inner"><div><div className="eyebrow eyebrow-light">READY WHEN YOU ARE</div><h2>Yuk, bikin sepatu<br/>lebih <span>fresh.</span></h2><p>Kirim foto atau ceritakan kondisi sepatumu. Kami bantu rekomendasikan perawatannya.</p></div><a className="btn btn-white btn-large" href={waLink("Halo Langkah Segar., saya ingin konsultasi perawatan sepatu.")} target="_blank" rel="noreferrer"><MessageCircle size={19}/> Chat Sikat. sekarang <ArrowUpRight size={18}/></a></div></section>
    </main>

    <footer className="footer">
      <div className="container footer-main">
        <div><Logo light/><p>Fresh steps start with<br/>proper shoe care.</p></div>
        <div className="footer-col"><b>Jelajahi</b><a href="#layanan">Layanan</a><a href="#cara-kerja">Cara kerja</a><a href="#faq">FAQ</a></div>
        <div className="footer-col"><b>Hubungi kami</b><span><MapPin size={15}/>{BUSINESS_ADDRESS}</span><a href={waLink()} target="_blank" rel="noreferrer"><MessageCircle size={15}/>WhatsApp Sikat.</a><a href={INSTAGRAM_URL} target="_blank" rel="noreferrer"><Instagram size={15}/>Instagram</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} Sikat. Shoes Cleaning</span><span>MADE WITH CARE.</span></div>
    </footer>

    <a className="floating-wa" href={waLink()} target="_blank" rel="noreferrer" aria-label="Chat WhatsApp"><MessageCircle size={23}/></a>
  </>;
}

export default App;
