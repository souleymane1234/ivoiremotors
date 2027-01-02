export function PageHero({
  kicker,
  title,
  text,
}: {
  kicker: string
  title: string
  text: string
}) {
  return (
    <section className="bg-ink text-ivory">
      <div className="container-page py-8 md:py-20">
        <p className="text-[11px] tracking-[0.2em] text-gold uppercase md:text-xs md:tracking-[0.24em]">{kicker}</p>
        <h1 className="mt-3 max-w-3xl font-display text-[1.85rem] leading-tight font-medium break-words md:mt-4 md:text-6xl md:leading-none">{title}</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-ivory/70 md:mt-5 md:text-base md:leading-7">{text}</p>
      </div>
    </section>
  )
}
