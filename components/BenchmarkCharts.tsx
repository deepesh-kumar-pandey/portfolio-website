
import type { BenchmarkChartGroup } from "@/data/portfolio";

export function BenchmarkCharts({
  charts,
}: {
  charts?: BenchmarkChartGroup[];
}) {
  if (!charts?.length) return null;

  return (
    <section
      aria-label="Project benchmark results"
      className="mt-8"
    >
      <div className="mb-5">
        <p className="font-mono text-[10px] uppercase tracking-widest text-accent">
          Performance Visualization
        </p>

        <h3 className="mt-2 text-lg font-semibold text-foreground">
          Benchmark results
        </h3>

        <p className="mt-2 text-sm leading-6 text-muted">
          Visual comparisons based on recorded project benchmark measurements.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        {charts.map((chart) => {
          const maxValue = Math.max(
            0,
            ...chart.items.map((item) => item.value),
          );

          return (
            <article
              key={chart.title}
              className="min-w-0 border border-border bg-surface p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h4 className="text-base font-semibold text-foreground">
                    {chart.title}
                  </h4>

                  {chart.description && (
                    <p className="mt-2 max-w-lg text-xs leading-6 text-muted">
                      {chart.description}
                    </p>
                  )}
                </div>

                <span className="shrink-0 font-mono text-[10px] uppercase tracking-wider text-subtle">
                  {chart.unit}
                </span>
              </div>

              <div className="mt-7 space-y-6">
                {chart.items.map((item) => {
                  const safeValue = Math.max(0, item.value);

                  const percentage =
                    maxValue > 0
                      ? Math.min((safeValue / maxValue) * 100, 100)
                      : 0;

                  return (
                    <div key={item.label}>
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <span className="text-sm text-muted">
                          {item.label}
                        </span>

                        <span className="font-mono text-sm font-semibold tabular-nums text-foreground">
                          {item.displayValue}
                        </span>
                      </div>

                      <div
                        className="mt-3 h-2 overflow-hidden rounded-full bg-background"
                        role="img"
                        aria-label={`${item.label}: ${item.displayValue}`}
                      >
                        <div
                          aria-hidden="true"
                          className="h-full rounded-full bg-accent transition-[width] duration-500 ease-out"
                          style={{
                            width: `${percentage}%`,
                          }}
                        />
                      </div>

                      {item.detail && (
                        <p className="mt-2 text-xs leading-5 text-subtle">
                          {item.detail}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
