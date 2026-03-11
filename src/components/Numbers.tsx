const stats = [
  { value: "7+", label: "本番運用中の\nWebアプリ" },
  { value: "13+", label: "GAS\nプロジェクト" },
  { value: "30+", label: "Python\n自動化スクリプト" },
  { value: "10+", label: "連携済み\n外部サービス" },
];

export function Numbers() {
  return (
    <section className="bg-hero-bg py-20">
      <div className="mx-auto max-w-5xl px-8">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-5xl font-bold text-white">{s.value}</p>
              <p className="mt-3 whitespace-pre-line text-[13px] leading-[1.6] text-white/50">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
