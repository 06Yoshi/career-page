const stats = [
  { value: "20→5", unit: "営業日", label: "決算速報の短縮" },
  { value: "150", unit: "%", label: "売上平均伸び率" },
  { value: "2,400", unit: "万円/年", label: "廃棄率改善の効果" },
  { value: "40", unit: "+本", label: "自動化ツール構築" },
];

export function Numbers() {
  return (
    <section className="bg-hero-bg py-24">
      <div className="mx-auto max-w-5xl px-8">
        <p className="mb-10 text-center text-[12px] tracking-[0.3em] text-white/30">
          KEY NUMBERS
        </p>
        <div className="grid grid-cols-2 gap-y-14 gap-x-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-[48px] font-bold leading-none text-accent-pop md:text-[56px]">
                  {s.value}
                </span>
                <span className="text-[16px] font-medium text-white/40">
                  {s.unit}
                </span>
              </div>
              <p className="mt-3 text-[13px] text-white/40">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
