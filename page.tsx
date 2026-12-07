"use client";

import { useState } from "react";

// بدل هاد الرقم برقم WhatsApp ديالك (بلا + وبلا 0 فالبداية)
const WHATSAPP_NUMBER = "212755259996";

const colors = [
  "bg-[#8b3a3a]", "bg-[#2f5d62]", "bg-[#4a4e8c]",
  "bg-[#5c7a3b]", "bg-[#7a3b6a]", "bg-[#a0522d]",
];

const books = [
  { title: "خوف - الجزء 1", img: "khawf1", stock: 2, price: 50 },
  { title: "خوف - الجزء 2", img: "khawf2", stock: 2, price: 50 },
  { title: "خوف - الجزء 3", img: "khawf3", stock: 2, price: 50 },
  { title: "أرض زيكولا - الجزء 1", img: "zikola1", stock: 2, price: 50 },
  { title: "أرض زيكولا - الجزء 2", img: "zikola2", stock: 2, price: 50 },
  { title: "أرض زيكولا - الجزء 3", img: "zikola3", stock: 2, price: 50 },
  { title: "آرسس - الجزء 1", img: "arsas1", stock: 1, price: 50 },
  { title: "آرسس - الجزء 2", img: "arsas2", stock: 1, price: 50 },
  { title: "مثلث الدماء", img: "muthallath", stock: 1, price: 50 },
  { title: "حمو", img: "hamou", stock: 1, price: 50 },
  { title: "مملكة الأشرار", img: "mamlaka-ashrar", stock: 1, price: 50 },
  { title: "مملكة الملعونين", img: "mamlaka-malaeen", stock: 1, price: 50 },
  { title: "مملكة المرعبين", img: "mamlaka-morob", stock: 1, price: 50 },
  { title: "أكتب حتى لا أنكر", img: "aktub-onker", stock: 1, price: 50 },
  { title: "أكتب حتى لا يأكلني شيطان", img: "aktub-shaytan", stock: 1, price: 50 },
  { title: "005", img: "005", stock: 1, price: 50 },
  { title: "الجساسة", img: "jassasa", stock: 1, price: 50 },
  { title: "السجيل", img: "sajil", stock: 1, price: 50 },
  { title: "جومانا", img: "jomana", stock: 1, price: 50 },
  { title: "كتيبة الخراب", img: "katibat-kharab", stock: 1, price: 50 },
  { title: "مجدولين", img: "majdolin", stock: 2, price: 50 },
  { title: "لن أبكي", img: "lan-abki", stock: 1, price: 50 },
  { title: "علمتني آية", img: "alamatni-aya", stock: 1, price: 50 },
  { title: "رسائل من القرآن", img: "rasail-quran", stock: 1, price: 50 },
  { title: "فاتتني صلاة", img: "fatatni-salat", stock: 1, price: 50 },
  { title: "رسائل من النبي", img: "rasail-nabi", stock: 1, price: 50 },
  { title: "العادات الذرية", img: "atomic-habits", stock: 1, price: 50 },
  { title: "فن اللامبالاة", img: "fan-lamobala", stock: 1, price: 50 },
  { title: "الغرور", img: "ghorour", stock: 1, price: 50 },
  { title: "لعنة أديمون", img: "", stock: 1, price: 50 },
  { title: "قنديشة: لعنة المدفونة", img: "", stock: 1, price: 50 },
  { title: "ابتسم فأنت ميت", img: "", stock: 1, price: 50 },
  { title: "الجزار", img: "", stock: 1, price: 50 },
];

export default function Home() {
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [bookTitle, setBookTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [error, setError] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = books.filter((b) => b.title.toLowerCase().includes(q));

  function goToRequest(title: string) {
    setBookTitle(title);
    document
      .getElementById("request")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  function sendRequest() {
    if (!name.trim() || !phone.trim() || !bookTitle.trim()) {
      setError("عافاك عمر: الاسم، رقم الهاتف، وسمية الكتاب");
      return;
    }
    setError("");
    const msg =
      "طلب كتاب جديد - Wara9i\n" +
      `الاسم: ${name}\n` +
      `الهاتف: ${phone}\n` +
      `المدينة: ${city || "-"}\n` +
      `الكتاب: ${bookTitle}\n` +
      `المؤلف: ${author || "-"}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  }

  const inputClass =
    "w-full rounded-xl border border-[#0f1b3d]/20 bg-white px-4 py-3 text-sm outline-none focus:border-[#0f1b3d]";

  return (
    <div dir="rtl" className="min-h-screen bg-[#f8f4ea] text-[#0f1b3d]">
      <header className="sticky top-0 z-10 bg-[#0f1b3d] shadow-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-[#f5ecd7]">Wara9i</h1>
            <p className="text-xs text-[#f5ecd7]/70">ورقي - مكتبتك الإلكترونية</p>
          </div>
          <nav className="flex gap-5 text-sm text-[#f5ecd7]">
            <a href="#books" className="hover:underline">الكتب</a>
            <a href="#request" className="hover:underline">اطلب كتاب</a>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-b from-[#0f1b3d] to-[#1b2d63] px-5 py-16 text-center">
        <h2 className="text-4xl font-bold text-[#f5ecd7] md:text-5xl">
          كتب، روايات وسلاسل بين يديك
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">
          Livres, romans et séries livrés partout au Maroc.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm">
          <span className="rounded-full bg-[#f5ecd7]/15 px-4 py-2 text-[#f5ecd7]">
            الدفع عند الاستلام
          </span>
          <span className="rounded-full bg-[#f5ecd7]/15 px-4 py-2 text-[#f5ecd7]">
            التوصيل لجميع المدن
          </span>
        </div>
        <div className="mx-auto mt-8 max-w-md">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="قلب على كتاب..."
            className="w-full rounded-full bg-white px-6 py-3 text-center text-[#0f1b3d] outline-none"
          />
        </div>
      </section>

      <main id="books" className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="mb-8 text-2xl font-bold">كتبنا ({filtered.length})</h2>

        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-md">
            <p className="text-xl font-bold">ما لقينا هاد الكتاب 😔</p>
            <p className="mt-2 text-sm text-gray-600">
              ما تقلقش، نجيبوه ليك! كليكي على الزر وعمر الطلب.
            </p>
            <button
              onClick={() => goToRequest(query)}
              className="mt-5 rounded-full bg-[#0f1b3d] px-8 py-3 font-semibold text-[#f5ecd7]"
            >
              اطلب هاد الكتاب
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((book, i) => (
              <div
                key={book.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative aspect-[2/3] overflow-hidden">
                  {book.img ? (
                    <img
                      src={`/covers/${book.img}.jpg`}
                      alt={book.title}
                      className="h-full w-full object-cover transition group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className={`${colors[i % colors.length]} flex h-full items-center justify-center p-4 text-center text-lg font-bold text-white`}
                    >
                      {book.title}
                    </div>
                  )}
                  <span
                    className={`absolute right-2 top-2 rounded-full px-3 py-1 text-xs font-semibold ${
                      book.stock === 1
                        ? "bg-red-600 text-white"
                        : "bg-[#f5ecd7] text-[#0f1b3d]"
                    }`}
                  >
                    {book.stock === 1 ? "آخر نسخة" : `متوفر: ${book.stock}`}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="h-12 text-sm font-bold leading-6">{book.title}</h3>
                  <p className="mt-2 text-xl font-bold">{book.price} MAD</p>
                  <button className="mt-3 w-full rounded-full bg-[#0f1b3d] py-2 text-sm font-semibold text-[#f5ecd7] transition hover:bg-[#1b2d63]">
                    أضف للسلة
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <section id="request" className="bg-[#efe6d0] px-5 py-14">
        <div className="mx-auto max-w-lg">
          <h2 className="text-center text-2xl font-bold">
            ما لقيتيش الكتاب اللي بغيتي؟ 📖
          </h2>
          <p className="mt-2 text-center text-sm text-gray-700">
            عمر الاستمارة، ونجيبوه ليك ونتواصلو معاك فـ WhatsApp.
          </p>

          <div className="mt-6 space-y-3">
            <input
              className={inputClass}
              placeholder="الاسم *"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className={inputClass}
              placeholder="رقم الهاتف *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
            <input
              className={inputClass}
              placeholder="المدينة"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
            <input
              className={inputClass}
              placeholder="سمية الكتاب *"
              value={bookTitle}
              onChange={(e) => setBookTitle(e.target.value)}
            />
            <input
              className={inputClass}
              placeholder="المؤلف (اختياري)"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
            {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
            <button
              onClick={sendRequest}
              className="w-full rounded-full bg-[#0f1b3d] py-3 font-semibold text-[#f5ecd7] transition hover:bg-[#1b2d63]"
            >
              صيفط الطلب عبر WhatsApp
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[#0f1b3d] py-8 text-center text-sm text-[#f5ecd7]/80">
        <p className="font-serif text-xl text-[#f5ecd7]">Wara9i</p>
        <p className="mt-2">ورقي - مكتبتك الإلكترونية | الدفع عند الاستلام</p>
      </footer>
    </div>
  );
}