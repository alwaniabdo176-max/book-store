'use client'
import Link from 'next/link'
import { useApp } from '@/lib/store'
export const mad = (n: number) => `${Number(n).toLocaleString('fr-MA')} MAD`
export function Cover({ b, big }: { b: any; big?: boolean }) {
 return b.cover_url ? <img src={b.cover_url} alt={b.title} className="w-full aspect-[2/3] object-cover rounded-md shadow-md" /> :
 <div className={`w-full aspect-[2/3] rounded-md shadow-md bg-gradient-to-br from-navy to-[#2b3f6b] text-beige flex flex-col justify-between p-4 ${big ? 'text-2xl' : 'text-sm'}`}><span className="font-serif font-bold leading-tight">{b.title}</span><span className="opacity-70 text-xs">{b.author}</span></div>
}
export function BookCard({ b }: { b: any }) {
 return <Link href={`/book/${b.id}`} className="group block"><div className="transition group-hover:-translate-y-1 group-hover:shadow-xl rounded-md"><Cover b={b} /></div>
 <h3 className="mt-3 font-semibold text-navy leading-snug line-clamp-2">{b.title}</h3><p className="text-sm text-navy/60">{b.author}</p><p className="font-bold text-navy mt-1">{mad(b.price)}</p></Link>
}
export function Grid({ list }: { list: any[] }) { return <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">{list.map(b => <BookCard key={b.id} b={b} />)}</div> }
export function Header() {
 const { lang, setLang, cart, t } = useApp(); const n = cart.reduce((s: number, i: any) => s + i.qty, 0)
 return <header className="sticky top-0 z-20 bg-navy text-white shadow"><div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
 <Link href="/" className="font-serif text-2xl font-bold tracking-wide">Wara<span className="text-sand">9</span>i</Link>
 <div className="flex items-center gap-4"><button onClick={() => setLang(lang === 'fr' ? 'ar' : 'fr')} className="text-sm border border-white/40 rounded px-3 py-1 hover:bg-white/10">{lang === 'fr' ? 'العربية' : 'Français'}</button>
 <Link href="/cart" aria-label={t('cart')} className="relative text-2xl">🛒{n > 0 && <span className="absolute -top-2 -end-3 bg-sand text-navy text-xs font-bold rounded-full min-w-5 h-5 grid place-items-center px-1">{n}</span>}</Link></div></div></header>
}
export function Footer() {
 const { t } = useApp()
 return <footer className="bg-navy text-beige mt-16"><div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6 text-sm">
 <div><p className="font-serif text-2xl text-white">Wara9i</p><p className="opacity-70 mt-2">Librairie en ligne • Maroc</p></div>
 <div><p className="font-semibold text-white mb-2">{t('contact')}</p><p>contact@wara9i.ma</p><p dir="ltr">+212 6 00 00 00 00</p><p>Casablanca, Maroc</p></div>
 <div className="flex gap-4 items-start"><a href="https://instagram.com" target="_blank" className="underline">Instagram</a><a href="https://facebook.com" target="_blank" className="underline">Facebook</a><a href="https://wa.me/212600000000" target="_blank" className="underline">WhatsApp</a></div></div></footer>
}
