const stats = [
  { value: "7+", label: "本番運用中の\nWebアプリ" },
  { value: "13+", label: "GAS\nプロジェクト" },
  { value: "30+", label: "Python\n自動化スクリプト" },
  { value: "10+", label: "連携済み\n外部サービス" },
];

export function Numbers() {
  return (
    <section className="border-y border-border bg-card py-16">
      <div className="mx-auto max-w-4xl px-6">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-4xl font-bold text-accent">{s.value}</p>
              <p className="mt-2 whitespace-pre-line text-sm text-muted">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
