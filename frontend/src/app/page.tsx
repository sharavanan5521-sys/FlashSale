'use client';

import { useCallback, useEffect, useState } from 'react';

import { DEMO_USER_ID } from '@/constants/api';
import { useCountdown } from '@/hooks/useCountdown';
import { createReservation, fetchProducts } from '@/lib/api';
import type { Product } from '@/types/product';

const RESERVATION_TTL_SECONDS = 10 * 60;

type ReserveState = 'idle' | 'loading' | 'success' | 'error';

export default function HomePage() {
  const [product, setProduct] = useState<Product | null>(null);
  const [pageError, setPageError] = useState<string | null>(null);
  const [reserveState, setReserveState] = useState<ReserveState>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [countdownActive, setCountdownActive] = useState(false);

  const { formatted, isComplete } = useCountdown(
    countdownActive ? RESERVATION_TTL_SECONDS : 0,
  );

  useEffect(() => {
    fetchProducts()
      .then((products) => {
        if (products.length === 0) {
          setPageError('No products available');
          return;
        }
        setProduct(products[0]);
      })
      .catch(() =>
        setPageError('Could not load product. Is the API running on port 3001?'),
      );
  }, []);

  const handleReserve = useCallback(async () => {
    if (!product) {
      return;
    }

    setReserveState('loading');
    setErrorMessage(null);
    setCountdownActive(false);

    try {
      const result = await createReservation(product.id, DEMO_USER_ID);
      setProduct((current) =>
        current ? { ...current, stock: result.remainingStock } : current,
      );
      setCountdownActive(true);
      setReserveState('success');
    } catch (error) {
      setReserveState('error');
      setErrorMessage(error instanceof Error ? error.message : 'Reservation failed');
    }
  }, [product]);

  const handleRetry = () => {
    setReserveState('idle');
    setErrorMessage(null);
    setCountdownActive(false);
  };

  if (pageError) {
    return (
      <main className="flex min-h-screen items-center justify-center p-8">
        <p className="text-center text-slate-400">{pageError}</p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="flex min-h-screen items-center justify-center p-8">
        <p className="text-center text-slate-400">Loading flash sale…</p>
      </main>
    );
  }

  const isIdle = reserveState === 'idle';
  const isLoading = reserveState === 'loading';
  const isSuccess = reserveState === 'success';
  const isError = reserveState === 'error';

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-md">
        <header className="mb-6 text-center">
          <h1 className="text-3xl font-bold tracking-tight">Flash Sale</h1>
          <p className="mt-1 text-sm text-slate-400">
            One unit per reservation · Hold expires in 10 minutes
          </p>
        </header>

        <article className="overflow-hidden rounded-2xl border border-[#2e3444] bg-surface shadow-2xl shadow-black/40">
          <div className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 px-4 py-2.5 text-xs font-bold uppercase tracking-widest text-white">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-white" aria-hidden />
            Flash sale live
          </div>

          <div className="p-6">
            <h2 className="text-2xl font-bold tracking-tight">{product.name}</h2>

            <div className="mt-3 flex gap-4 text-sm text-slate-400">
              <span className="font-semibold text-white">
                ${product.price.toLocaleString()}
              </span>
              <span>{product.stock} left</span>
            </div>

            <span className="mt-4 inline-flex rounded-full bg-red-500/15 px-3 py-1 text-xs font-semibold text-red-300">
              Limited stock — act fast
            </span>

            <div className="mt-6 space-y-4">
              <button
                type="button"
                disabled={!isIdle || isLoading || isSuccess}
                onClick={handleReserve}
                className="w-full rounded-xl bg-gradient-to-br from-red-500 to-orange-500 px-4 py-3.5 text-base font-semibold text-white transition enabled:hover:opacity-95 enabled:active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? 'Reserving your unit…' : 'Reserve now'}
              </button>

              {isLoading && (
                <p className="text-center text-sm text-slate-400" role="status">
                  Reserving your unit…
                </p>
              )}

              {isSuccess && (
                <div
                  className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-center"
                  role="status"
                >
                  <h3 className="font-semibold text-emerald-400">Reservation confirmed</h3>
                  <p className="mt-1 text-sm text-slate-300">
                    Your unit is held. Complete checkout before time runs out.
                  </p>
                  <div
                    className="my-3 font-mono text-4xl font-bold tabular-nums tracking-wide text-white"
                    aria-live="polite"
                  >
                    {formatted}
                  </div>
                  <p className="text-sm text-slate-400">
                    {isComplete
                      ? 'Your hold has expired.'
                      : 'Time remaining on your reservation'}
                  </p>
                </div>
              )}

              {isError && errorMessage && (
                <div
                  className="rounded-xl border border-red-400/25 bg-red-500/10 p-4"
                  role="alert"
                >
                  <strong className="block text-red-400">Reservation failed</strong>
                  <p className="mt-1 text-sm text-red-200/90">{errorMessage}</p>
                  <button
                    type="button"
                    onClick={handleRetry}
                    className="mt-4 w-full rounded-xl border border-[#2e3444] bg-surface-elevated px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#2a3040]"
                  >
                    Try again
                  </button>
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </main>
  );
}
