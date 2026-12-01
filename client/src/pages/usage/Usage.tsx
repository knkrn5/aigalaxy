import { useCallback, useEffect, useState } from "react";
import { FiMessageSquare, FiRefreshCw, FiZap } from "react-icons/fi";
import { getUsage } from "../../api/usageApi";

type UsageStats = {
  maxRequests: number;
  maxTokens: number;
  requestUsed: number;
  tokensUsed: number;
};

const isUsageStats = (value: unknown): value is UsageStats => {
  if (!value || typeof value !== "object") return false;

  const usage = value as Record<string, unknown>;
  return ["maxRequests", "maxTokens", "requestUsed", "tokensUsed"].every(
    (key) => typeof usage[key] === "number",
  );
};

const formatNumber = (value: number) => new Intl.NumberFormat("en-IN").format(value);
const usagePercent = (used: number, maximum: number) => maximum > 0 ? Math.min(Math.round((used / maximum) * 100), 100) : 0;

type UsageBarProps = {
  label: string;
  used: number;
  maximum: number;
  icon: typeof FiMessageSquare;
};

function UsageBar({ label, used, maximum, icon: Icon }: Readonly<UsageBarProps>) {
  const percent = usagePercent(used, maximum);
  const remaining = Math.max(maximum - used, 0);

  return (
    <article className="border-2 border-primary bg-tertiary p-5 shadow-primary sm:p-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center border-2 border-primary bg-secondary text-xl shadow-primary">
            <Icon aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-Archivo-Black text-lg uppercase sm:text-xl">{label}</h2>
            <p className="font-Oswald text-sm font-bold tracking-wide text-secondary">{formatNumber(remaining)} remaining</p>
          </div>
        </div>
        <span className="font-Archivo-Black text-2xl leading-none sm:text-3xl">{percent}%</span>
      </div>

      <div
        className="mt-5 h-5 overflow-hidden border-2 border-primary bg-secondary p-0.5"
        role="progressbar"
        aria-label={`${label} usage`}
        aria-valuemin={0}
        aria-valuemax={maximum}
        aria-valuenow={Math.min(used, maximum)}
        aria-valuetext={`${formatNumber(used)} of ${formatNumber(maximum)} ${label.toLowerCase()} used`}
      >
        <div className="h-full bg-primary-inverted transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-3">
        <p className="font-Bitcount-Grid-Double text-sm font-bold text-secondary">USED</p>
        <p className="font-Archivo-Black text-base sm:text-lg">
          {formatNumber(used)} <span className="font-Oswald text-sm text-secondary">/ {formatNumber(maximum)}</span>
        </p>
      </div>
    </article>
  );
}

export default function Usage() {
  const [usage, setUsage] = useState<UsageStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsage = useCallback(async () => {
    setIsLoading(true);
    setError(null);

    const result = await getUsage();
    if (result.success && isUsageStats(result.message)) {
      setUsage(result.message);
    } else {
      setUsage(null);
      setError(typeof result.message === "string" ? result.message : "Unable to load usage data.");
    }

    setIsLoading(false);
  }, []);

  useEffect(() => {
    void fetchUsage();
  }, [fetchUsage]);

  return (
    <main className="flex h-full min-h-0 items-center justify-center bg-primary px-5 py-3 sm:px-8 sm:py-4 lg:px-16 lg:py-5">
      <section className="relative w-full max-w-4xl overflow-hidden border-3 border-primary bg-secondary px-7 py-7 text-primary shadow-primary sm:px-10 sm:py-8" aria-labelledby="usage-title">
        <div className="absolute right-5 top-5 size-4.5 border-3 border-primary bg-tertiary" aria-hidden="true" />
        <div className="absolute bottom-5 left-5 size-4.5 border-3 border-primary bg-tertiary" aria-hidden="true" />

        <header className="text-center">
          <p className="font-Oswald text-xs font-bold tracking-[0.18em]">ACCOUNT ACTIVITY</p>
          <h1 id="usage-title" className="mt-2 font-Archivo-Black text-4xl leading-none tracking-tighter uppercase sm:text-6xl">Usage</h1>
          <p className="mt-3 font-Bitcount-Grid-Double text-sm font-bold text-secondary sm:text-base">Track your requests and token allowance.</p>
        </header>

        <div className="my-6 flex items-center gap-3" aria-hidden="true">
          <div className="h-0.75 flex-1 bg-primary-inverted" />
          <span className="text-xl">✦</span>
          <div className="h-0.75 flex-1 bg-primary-inverted" />
        </div>

        {isLoading && (
          <div className="grid gap-4 sm:grid-cols-2" aria-label="Loading usage data">
            {["requests", "tokens"].map((item) => (
              <div key={item} className="h-52 animate-pulse border-2 border-primary bg-tertiary" />
            ))}
          </div>
        )}

        {!isLoading && error && (
          <div className="border-2 border-primary bg-tertiary p-6 text-center shadow-primary">
            <p className="font-Archivo-Black text-xl uppercase">Usage unavailable</p>
            <p className="mt-2 font-Oswald text-lg text-secondary">{error}</p>
            <button type="button" onClick={() => void fetchUsage()} className="mt-5 inline-flex items-center gap-2 border-2 border-primary bg-secondary px-5 py-2 font-Archivo-Black text-sm uppercase shadow-primary transition duration-150 hover:translate-x-0.5 hover:translate-y-0.5 hover-bg-primary">
              <FiRefreshCw aria-hidden="true" />
              Try again
            </button>
          </div>
        )}

        {!isLoading && usage && (
          <div className="grid gap-4 sm:grid-cols-2">
            <UsageBar label="Requests" used={usage.requestUsed} maximum={usage.maxRequests} icon={FiMessageSquare} />
            <UsageBar label="Tokens" used={usage.tokensUsed} maximum={usage.maxTokens} icon={FiZap} />
          </div>
        )}
      </section>
    </main>
  );
}
