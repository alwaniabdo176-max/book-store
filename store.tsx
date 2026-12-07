'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
const D: any = {
 fr: { search:'Rechercher un livre ou un auteur…', all:'Tout', best:'Meilleures ventes', newa:'Nouveautés', series:'Séries populaires', add:'Ajouter au panier', cart:'Panier', empty:'Votre panier est vide.', total:'Total', qty:'Quantité', inStock:'En stock', out:'Épuisé', related:'Livres similaires', name:'Nom complet', phone:'Téléphone (06… ou +212…)', city:'Ville', addr:'Adresse de livraison', cod:'Paiement à la livraison (cash)', confirm:'Confirmer la commande', thanks:'Merci pour votre commande !', orderNo:'Numéro de commande', back:'Retour à la boutique', loading:'Chargement…', err:'Une erreur est survenue.', none:'Aucun livre trouvé.', tomes:'Tomes de la série', nf:'Page introuvable', retry:'Réessayer', hero:'Des livres qui vous ressemblent', sub:'Librairie en ligne au Maroc — livraison partout, paiement à la réception.', contact:'Contact', remove:'Retirer', added:'Ajouté ✓', call:'Nous vous appellerons pour confirmer la livraison.', bad:'Vérifiez les champs du formulaire.' },
 ar: { search:'ابحث عن كتاب أو مؤلف…', all:'الكل', best:'الأكثر مبيعاً', newa:'وصل حديثاً', series:'سلاسل مشهورة', add:'أضف إلى السلة', cart:'السلة', empty:'سلتك فارغة.', total:'المجموع', qty:'الكمية', inStock:'متوفر', out:'نفد', related:'كتب مشابهة', name:'الاسم الكامل', phone:'الهاتف (06… أو +212…)', city:'المدينة', addr:'عنوان التوصيل', cod:'الدفع عند الاستلام', confirm:'تأكيد الطلب', thanks:'شكراً على طلبك!', orderNo:'رقم الطلب', back:'العودة إلى المتجر', loading:'جارٍ التحميل…', err:'حدث خطأ.', none:'لا توجد كتب.', tomes:'أجزاء السلسلة', nf:'الصفحة غير موجودة', retry:'إعادة المحاولة', hero:'كتب تشبهك', sub:'مكتبة إلكترونية في المغرب — توصيل لكل المدن والدفع عند الاستلام.', contact:'اتصل بنا', remove:'حذف', added:'تمت الإضافة ✓', call:'سنتصل بك لتأكيد التوصيل.', bad:'تحقق من بيانات النموذج.' } }
type Item = { id:string; title:string; price:number; qty:number; stock:number }
const Ctx = createContext<any>(null)
export const useApp = () => useContext(Ctx)
export function Provider({ children }: { children: ReactNode }) {
 const [lang, setLang] = useState('fr'); const [cart, setCart] = useState<Item[]>([]); const [ready, setReady] = useState(false)
 useEffect(() => { try { setLang(localStorage.getItem('lang') || 'fr'); setCart(JSON.parse(localStorage.getItem('cart') || '[]')) } catch {} setReady(true) }, [])
 useEffect(() => { if (!ready) return; localStorage.setItem('cart', JSON.stringify(cart)) }, [cart, ready])
 useEffect(() => { localStorage.setItem('lang', lang); document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
 const t = (k: string) => D[lang][k] || k
 const add = (b: any, n = 1) => setCart(c => { const x = c.find(i => i.id === b.id); const q = Math.min(b.stock, (x?.qty || 0) + n); return x ? c.map(i => i.id === b.id ? { ...i, qty: q, stock: b.stock } : i) : [...c, { id: b.id, title: b.title, price: b.price, qty: q, stock: b.stock }] })
 const setQty = (id: string, q: number) => setCart(c => c.map(i => i.id === id ? { ...i, qty: Math.max(1, Math.min(i.stock, q)) } : i))
 const remove = (id: string) => setCart(c => c.filter(i => i.id !== id))
 const clear = () => setCart([])
 return <Ctx.Provider value={{ lang, setLang, t, cart, add, setQty, remove, clear }}>{children}</Ctx.Provider>
}
