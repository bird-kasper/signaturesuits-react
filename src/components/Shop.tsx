import { site } from '@/data/content'
import { Reveal } from './Reveal'

export function Shop() {
  const rows: [string, string][] = [
    ['Mall', 'George Square Mall'], ['Floor', '1st Floor'], ['Landmark', site.landmark], ['Avenue', 'George Silundika Ave'], ['Between', '8th & 9th Ave'], ['Fits', 'Men · Women · Kids'],
  ]
  return (
    <section id="shop" aria-labelledby="shop-title" className="on-paper bg-paper-2 py-24 text-[#17130f] md:py-36">
      <Reveal className="wrap grid gap-14 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p data-r className="mono text-gold-deep">03 · The Shop</p>
          <h2 data-r id="shop-title" className="mt-5 text-[clamp(2.4rem,5.4vw,4.8rem)] font-light">Signature Suits, in the heart of <em className="text-gold-deep">Bulawayo.</em></h2>
          <div data-r className="mt-8 max-w-[58ch] space-y-5 text-lg leading-relaxed text-[#3d352c]">
            <p>We specialise in high-quality, affordable suits tailored for men, women and kids, perfect for weddings, formal events, business meetings and special occasions.</p>
            <p>Our suits are crafted in Turkey, and we carry a wide range of stylish, modern designs alongside classic, timeless styles. Whether you are after a custom-fit suit or a ready-to-wear option, you will find it here.</p>
            <p>You will find us at 90 on George Square Mall, on the first floor, opposite Watering Hole, along George Silundika Avenue between 8th and 9th Avenue. We pride ourselves on exceptional customer service and a commitment to helping you look your best.</p>
          </div>
        </div>
        <div data-r className="reg self-start border border-dashed border-[#17130f]/40 bg-paper p-7 md:p-9">
          <h3 className="font-display text-3xl italic">Signature Suits</h3>
          <dl className="mt-6 divide-y divide-dashed divide-[#17130f]/30">
            {rows.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-3"><dt className="mono text-gold-deep">{k}</dt><dd className="text-right">{v}</dd></div>
            ))}
          </dl>
          <p className="mono mt-6 text-[#5e544a]">We also serve</p>
          <p className="mt-2 leading-relaxed">{site.servedAreas.join(', ')}.</p>
        </div>
      </Reveal>
    </section>
  )
}
