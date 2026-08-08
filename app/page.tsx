'use client'

import { useState } from 'react'
import Image from 'next/image'
import { flavours } from '@/lib/flavours'
import { supabase } from '@/lib/supabase'

function Stars({
  value,
  accent,
  onChange,
}: {
  value: number
  accent: string
  onChange: (v: number) => void
}) {
  return (
    <div className="flex gap-1.5" role="radiogroup" aria-label="Rating">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={value === n}
          aria-label={`${n} star${n > 1 ? 's' : ''}`}
          onClick={() => onChange(value === n ? 0 : n)}
          className="p-1 -m-1 touch-manipulation"
        >
          <svg
            viewBox="0 0 24 24"
            className={`h-8 w-8 transition-transform active:scale-90 ${
              n <= value ? 'animate-pop' : ''
            }`}
            fill={n <= value ? accent : 'none'}
            stroke={n <= value ? accent : '#b8a888'}
            strokeWidth="1.5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M11.48 3.5a.56.56 0 011.04 0l2.12 5.11a.56.56 0 00.48.35l5.52.44c.5.04.7.66.32.99l-4.2 3.6a.56.56 0 00-.18.56l1.28 5.38a.56.56 0 01-.84.61L12.3 17.66a.56.56 0 00-.6 0l-4.72 2.88a.56.56 0 01-.84-.6l1.28-5.39a.56.56 0 00-.18-.56l-4.2-3.6a.56.56 0 01.32-.99l5.52-.44a.56.56 0 00.48-.35l2.12-5.1z"
            />
          </svg>
        </button>
      ))}
    </div>
  )
}

export default function FeedbackPage() {
  const [ratings, setRatings] = useState<Record<string, number>>({})
  const [favourite, setFavourite] = useState<string | null>(null)
  const [generalFeedback, setGeneralFeedback] = useState('')
  const [ideas, setIdeas] = useState('')
  const [name, setName] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const hasContent =
    Object.values(ratings).some((v) => v > 0) ||
    generalFeedback.trim() !== '' ||
    ideas.trim() !== '' ||
    favourite !== null

  async function handleSubmit() {
    if (!hasContent) {
      setError('Please rate at least one flavour or write some feedback first.')
      return
    }
    setError(null)
    setSubmitting(true)
    const cleanRatings = Object.fromEntries(
      Object.entries(ratings).filter(([, v]) => v > 0)
    )
    const { error: insertError } = await supabase.from('feedback').insert({
      ratings: cleanRatings,
      favourite_flavour: favourite,
      general_feedback: generalFeedback.trim() || null,
      new_product_ideas: ideas.trim() || null,
      visitor_name: name.trim() || null,
      source: 'food-fest',
    })
    setSubmitting(false)
    if (insertError) {
      setError('Something went wrong — please try again.')
      return
    }
    setDone(true)
  }

  if (done) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center px-6 text-center">
        <div className="animate-pop">
          <div className="mx-auto mb-6 w-fit rounded-2xl bg-crimson-700 px-8 py-5">
            <Image
              src="/MiraiLogo1.png"
              alt="Mirai Nuts"
              width={160}
              height={85}
              className="mx-auto"
            />
          </div>
          <h1 className="font-heading text-4xl font-semibold text-crimson-700">
            Thank you!
          </h1>
          <p className="mt-3 text-dark-700">
            Your feedback helps us perfect every batch. Come back to the stall
            and say hi!
          </p>
          <p className="mt-6 text-sm text-cream-400">
            — Team Mirai 🌰
          </p>
        </div>
      </main>
    )
  }

  return (
    <main className="pb-16">
      {/* Header */}
      <header className="bg-crimson-700 pb-8 pt-8 text-center">
        <div className="mx-auto max-w-md px-4">
          <Image
            src="/MiraiLogo1.png"
            alt="Mirai Nuts"
            width={140}
            height={74}
            className="mx-auto mb-4"
            priority
          />
          <h1 className="font-heading text-3xl font-semibold text-cream-50">
            How did we do?
          </h1>
          <p className="mt-2 text-sm text-cream-200">
            Rate the flavours you tasted — it takes under a minute.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-md px-4 pt-8">

      {/* Flavour ratings */}
      <section className="space-y-3">
        {flavours.map((f) => (
          <div
            key={f.id}
            className="flex items-center gap-4 rounded-2xl border border-cream-200 bg-white/70 p-4 shadow-sm"
          >
            <Image
              src={f.image}
              alt={f.name}
              width={64}
              height={88}
              className="h-22 w-16 shrink-0 object-contain"
            />
            <div className="min-w-0 flex-1">
              <h2 className="font-heading text-lg font-semibold leading-tight text-dark-900">
                {f.name}
              </h2>
              <p className="truncate text-xs text-dark-700/70">{f.tagline}</p>
              <div className="mt-1.5">
                <Stars
                  value={ratings[f.id] ?? 0}
                  accent={f.accentColor}
                  onChange={(v) => setRatings((r) => ({ ...r, [f.id]: v }))}
                />
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Favourite */}
      <section className="mt-8">
        <h2 className="font-heading text-xl font-semibold text-crimson-700">
          Your favourite?
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {flavours.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFavourite(favourite === f.id ? null : f.id)}
              className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                favourite === f.id
                  ? 'border-crimson-700 bg-crimson-700 text-cream-50'
                  : 'border-cream-300 bg-white/70 text-dark-800'
              }`}
            >
              {f.name}
            </button>
          ))}
        </div>
      </section>

      {/* General feedback */}
      <section className="mt-8">
        <h2 className="font-heading text-xl font-semibold text-crimson-700">
          Anything you&apos;d like to tell us?
        </h2>
        <textarea
          value={generalFeedback}
          onChange={(e) => setGeneralFeedback(e.target.value)}
          rows={3}
          maxLength={1000}
          placeholder="Taste, packaging, price, the stall — we're all ears…"
          className="mt-3 w-full rounded-2xl border border-cream-300 bg-white/70 p-4 text-sm outline-none placeholder:text-cream-400 focus:border-gold-500"
        />
      </section>

      {/* What's next */}
      <section className="mt-6">
        <h2 className="font-heading text-xl font-semibold text-crimson-700">
          What should Mirai make next?
        </h2>
        <p className="mt-1 text-xs text-dark-700/70">
          New flavours, new products — dream big, we&apos;re listening.
        </p>
        <textarea
          value={ideas}
          onChange={(e) => setIdeas(e.target.value)}
          rows={3}
          maxLength={1000}
          placeholder="e.g. Wasabi cashews, caramel almonds, trail mix…"
          className="mt-3 w-full rounded-2xl border border-cream-300 bg-white/70 p-4 text-sm outline-none placeholder:text-cream-400 focus:border-gold-500"
        />
      </section>

      {/* Name (optional) */}
      <section className="mt-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={100}
          placeholder="Your name (optional)"
          className="w-full rounded-2xl border border-cream-300 bg-white/70 p-4 text-sm outline-none placeholder:text-cream-400 focus:border-gold-500"
        />
      </section>

      {error && (
        <p className="mt-4 text-center text-sm text-crimson-500">{error}</p>
      )}

      <button
        type="button"
        onClick={handleSubmit}
        disabled={submitting}
        className="mt-6 w-full rounded-full bg-crimson-700 py-4 font-semibold text-cream-50 shadow-lg transition-transform active:scale-[0.98] disabled:opacity-60"
      >
        {submitting ? 'Sending…' : 'Submit feedback'}
      </button>

        <p className="mt-4 text-center text-xs text-cream-400">
          Thank you for visiting the Mirai stall 🌰
        </p>
      </div>
    </main>
  )
}
