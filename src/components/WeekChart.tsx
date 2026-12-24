import { formatWholeMoney, week } from "@/lib/data";

/** This week's bars in front, last week's behind them, on one scale. */
export function WeekChart() {
  const top = Math.max(...week.flatMap((d) => [d.now, d.before]));
  const height = (value: number) => `${(value / top) * 100}%`;

  return (
    <figure>
      <div className="flex h-56 items-stretch gap-2 sm:gap-4" aria-hidden="true">
        {week.map((d, i) => (
          <div key={d.day} className="flex min-w-0 flex-1 flex-col">
            <div className="relative mt-6 flex-1 border-b border-line">
              <div className="absolute bottom-0 left-0 w-4/5 rounded-t bg-past" style={{ height: height(d.before) }} />
              <div
                className={`absolute right-0 bottom-0 w-4/5 rounded-t ${i === week.length - 1 ? "bg-brand" : "bg-brand/60"}`}
                style={{ height: height(d.now) }}
              >
                <span className="absolute inset-x-0 -top-6 hidden text-center text-sm font-semibold tabular-nums sm:block">
                  {formatWholeMoney(d.now)}
                </span>
              </div>
            </div>
            <span className="pt-2 text-center text-sm text-muted">{d.day}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-brand" /> This week
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-past" /> Last week
        </span>
      </figcaption>
      <table className="sr-only">
        <caption>Sales per day</caption>
        <thead>
          <tr>
            <th scope="col">Day</th>
            <th scope="col">This week</th>
            <th scope="col">Last week</th>
          </tr>
        </thead>
        <tbody>
          {week.map((d) => (
            <tr key={d.day}>
              <th scope="row">{d.day}</th>
              <td>{formatWholeMoney(d.now)}</td>
              <td>{formatWholeMoney(d.before)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
