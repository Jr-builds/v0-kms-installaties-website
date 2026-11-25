import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { getGoogleRating } from '@/lib/google-rating'
import { trustLinks } from '@/lib/trust-links'

interface TrustBarProps {
  /** @deprecated No longer affects layout; kept so existing pages compile unchanged. */
  variant?: 'full' | 'slim'
}

export default async function TrustBar({ variant: _variant = 'full' }: TrustBarProps = {}) {
  const google = await getGoogleRating()
  const filledStars = Math.round(google.ratingValue)

  return (
    <section className="bg-kms-light border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
        <div className="flex items-center justify-center">
          <a
            href={trustLinks.googleReviews.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center gap-2.5 rounded-full border border-gray-200 bg-white py-2 pl-4 pr-3 shadow-sm transition-all hover:shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-kms-navy sm:gap-3 sm:pl-5 sm:pr-4"
            aria-label={`Google reviews: ${google.ratingValue.toFixed(1)} uit 5, ${google.reviewCount} reviews. Lees alle reviews`}
          >
            <Image
              src={trustLinks.googleReviews.logo}
              alt=""
              width={22}
              height={22}
              className="h-[22px] w-[22px] shrink-0 rounded-full"
            />
            <span className="flex items-center gap-0.5" aria-hidden>
              {[...Array(5)].map((_, i) => (
                <span
                  key={i}
                  className={`text-base leading-none ${i < filledStars ? 'text-[#fbbc04]' : 'text-gray-300'}`}
                >
                  &#9733;
                </span>
              ))}
            </span>
            <span className="flex min-w-0 items-baseline gap-1.5 whitespace-nowrap">
              <span className="text-base font-bold text-kms-navy">
                {google.ratingValue.toFixed(1)}
              </span>
              <span className="text-xs text-gray-500">{google.reviewCount} reviews</span>
            </span>
            <span className="hidden h-4 w-px bg-gray-200 sm:block" aria-hidden />
            <span className="hidden items-center gap-1 whitespace-nowrap text-xs font-semibold text-kms-navy sm:flex">
              Lees alle reviews
              <ArrowRight
                className="size-3.5 transition-transform group-hover:translate-x-0.5"
                strokeWidth={2.5}
                aria-hidden
              />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
