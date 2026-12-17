import { site } from '@/data/content'
import { Reveal } from './Reveal'

export function Shop() {
  const rows: [string, string][] = [
    ['Mall', 'George Square Mall'], ['Floor', '1st Floor'], ['Landmark', site.landmark], ['Avenue', 'George Silundika Ave'], ['Between', '8th & 9th Ave'], ['Fits', 'Men, women and kids'],
  ]
  return (
    <section id="shop" aria-labelledby="shop-title" className="relative bg-bone py-24 md:py-36">
      <Reveal className="wrap grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
        <div>
          <p data-r className="label text-red">03 / The Shop</p>
          <h2 data-r id="shop-title" className="h-display mt-5">Signature Suits, in the heart of <span className="text-red">Bulawayo.</span></h2>
          <div data-r className="mt-8 max-w-[58ch] space-y-5 text-lg leading-relaxed text-ink-soft">
            <p>We specialise in high-quality, affordable suits tailored for men, women and kids, perfect for weddings, formal events, business meetings and special occasions.</p>
            <p>Our suits are crafted in Turkey, and we carry a wide range of stylish, modern designs alongside classic, timeless styles. Whether you are after a custom-fit suit or a ready-to-wear option, you will find it here.</p>
            <p>You will find us at 90 on George Square Mall, on the first floor, opposite Watering Hole, along George Silundika Avenue between 8th and 9th Avenue. We pride ourselves on exceptional customer service and a commitment to helping you look your best.</p>
          </div>
        </div>
        {/* a garment label: the shop's spec sheet */}
        <div data-r className="self-start">
          <div className="relative bg-paper px-7 pb-8 pt-9 shadow-[0_30px_60px_-34px_rgba(16,26,46,.5)] md:px-9" style={{ clipPath: 'polygon(0 0,100% 0,100% calc(100% - 14px),97% 100%,94% calc(100% - 14px),91% 100%,88% calc(100% - 14px),85% 100%,82% calc(100% - 14px),79% 100%,76% calc(100% - 14px),73% 100%,70% calc(100% - 14px),67% 100%,64% calc(100% - 14px),61% 100%,58% calc(100% - 14px),55% 100%,52% calc(100% - 14px),49% 100%,46% calc(100% - 14px),43% 100%,40% calc(100% - 14px),37% 100%,34% calc(100% - 14px),31% 100%,28% calc(100% - 14px),25% 100%,22% calc(100% - 14px),19% 100%,16% calc(100% - 14px),13% 100%,10% calc(100% - 14px),7% 100%,4% calc(100% - 14px),0 100%)' }}>
            <span aria-hidden className="absolute left-1/2 top-3 size-3 -translate-x-1/2 rounded-full bg-bone shadow-[inset_0_1px_3px_rgba(16,26,46,.5)]" />
            <h3 className="text-center font-display text-3xl font-semibold italic">Signature Suits</h3>
            <p className="label mt-1 text-center text-ink-soft">Your style, perfected.</p>
            <dl className="mt-7 divide-y divide-ink/15 border-y border-ink/15">
              {rows.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 py-3"><dt className="label text-ink-soft">{k}</dt><dd className="text-right font-medium">{v}</dd></div>
              ))}
            </dl>
            <p className="label mt-6 text-ink-soft">We also serve</p>
            <p className="mt-1.5 leading-relaxed">{site.servedAreas.join(', ')}.</p>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
