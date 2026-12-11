import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageSquarePlus, Star } from 'lucide-react';
import {
  SERVICE_FORM_OPTIONS,
  type RealReviewItem,
} from '../data/studioData';

interface TestimonialsSectionProps {
  reviews: RealReviewItem[];
  onSubmitReview: (payload: {
    authorName: string;
    service: string;
    roleOrProject: string;
    rating: number;
    quote: string;
  }) => Promise<void>;
}

export function TestimonialsSection({
  reviews,
  onSubmitReview,
}: TestimonialsSectionProps) {
  const [authorName, setAuthorName] = useState('');
  const [service, setService] = useState(SERVICE_FORM_OPTIONS[0]);
  const [roleOrProject, setRoleOrProject] = useState('');
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState('');
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (authorName.trim().length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (quote.trim().length < 10) {
      setError('Please write at least 10 characters sharing your real review.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmitReview({
        authorName: authorName.trim(),
        service,
        roleOrProject: roleOrProject.trim(),
        rating,
        quote: quote.trim(),
      });
      setAuthorName('');
      setRoleOrProject('');
      setQuote('');
      setRating(5);
      setSuccessMsg('Thank you! Your review has been published.');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not publish review.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      className="relative border-b border-white/10 bg-[#07080d] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl border-b border-white/10 pb-8">
          <p className="font-mono text-xs tracking-[0.2em] text-violet-400 uppercase">
            04. Client Reviews
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
            Real Feedback from Studio Clients
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Anyone can share their genuine review below—no sign-in required.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Real Reviews List */}
          <div className="lg:col-span-7">
            {reviews.length === 0 ? (
              <div className="glass-panel flex h-full min-h-[260px] flex-col items-center justify-center rounded-2xl p-8 text-center">
                <MessageSquarePlus className="h-8 w-8 text-violet-400" />
                <h3 className="mt-3 font-display text-xl font-bold text-white">
                  No Client Reviews Yet
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
                  Be the first to share your honest feedback on our video editing or poster design work.
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                {reviews.map((item, idx) => (
                  <motion.blockquote
                    key={item.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.2) }}
                    className="glass-panel flex flex-col justify-between rounded-2xl p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3.5 text-xs">
                        <span className="font-medium text-blue-400">{item.service}</span>
                        <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                          {Array.from({ length: 5 }).map((_, starIdx) => (
                            <Star
                              key={starIdx}
                              className={`h-3.5 w-3.5 ${
                                starIdx < item.rating
                                  ? 'fill-amber-400 text-amber-400'
                                  : 'text-zinc-700'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-200 sm:text-base">
                        “{item.quote}”
                      </p>
                    </div>

                    <footer className="mt-5 border-t border-white/10 pt-4">
                      <div className="font-display text-base font-bold text-white">
                        {item.authorName}
                      </div>
                      <div className="mt-0.5 text-xs text-zinc-400">
                        {item.roleOrProject} ·{' '}
                        <span className="font-mono">
                          {new Date(item.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </footer>
                  </motion.blockquote>
                ))}
              </div>
            )}
          </div>

          {/* Right: Open Review Form (No Sign In Required) */}
          <div className="lg:col-span-5">
            <div className="glass-panel rounded-2xl p-6">
              <h3 className="font-display text-xl font-bold text-white">
                Write a Review
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Share your experience directly—no account or sign-in needed.
              </p>

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="review-author"
                    className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                  >
                    Your Name *
                  </label>
                  <input
                    id="review-author"
                    type="text"
                    required
                    maxLength={80}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g., Rahul Nair"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="review-service"
                    className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                  >
                    Service Used
                  </label>
                  <select
                    id="review-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090a10] px-3.5 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none"
                  >
                    {SERVICE_FORM_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="review-role"
                    className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                  >
                    Brand / Event / Role (Optional)
                  </label>
                  <input
                    id="review-role"
                    type="text"
                    maxLength={100}
                    value={roleOrProject}
                    onChange={(e) => setRoleOrProject(e.target.value)}
                    placeholder="e.g., Creator or Event Organizer"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider">
                    Rating
                  </span>
                  <div className="mt-2 flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setRating(value)}
                        aria-label={`Rate ${value} stars`}
                        className="rounded-lg border border-white/10 bg-white/5 p-2 transition-colors hover:border-amber-400/50"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            value <= rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-zinc-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="review-quote"
                    className="block text-xs font-semibold text-zinc-300 uppercase tracking-wider"
                  >
                    Your Review *
                  </label>
                  <textarea
                    id="review-quote"
                    rows={3}
                    required
                    minLength={10}
                    maxLength={800}
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Share your feedback on the edit, poster quality, and delivery..."
                    className="mt-1.5 w-full resize-y rounded-xl border border-white/15 bg-black/60 px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {error}
                  </p>
                )}

                {successMsg && (
                  <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{successMsg}</span>
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-bold text-white transition-all hover:from-violet-500 hover:to-blue-500 disabled:opacity-60 glow-accent-btn"
                >
                  <MessageSquarePlus className="h-4 w-4" />
                  <span>{submitting ? 'Publishing...' : 'Publish Review'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
