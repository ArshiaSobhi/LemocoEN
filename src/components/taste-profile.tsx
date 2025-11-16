import type { TasteMetric } from "@/data/products";

type TasteProfileProps = {
  metrics: TasteMetric[];
};

export function TasteProfile({ metrics }: TasteProfileProps) {
  return (
    <div className="space-y-2">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <div className="flex items-center justify-between text-xs font-semibold text-text-muted">
            <span>{metric.label}</span>
            <span>{metric.description}</span>
          </div>
          <div className="mt-1 flex gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <span
                key={index}
                className={`h-1.5 flex-1 rounded-full ${
                  index < metric.value ? "bg-accent-gold" : "bg-white/10"
                }`}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
