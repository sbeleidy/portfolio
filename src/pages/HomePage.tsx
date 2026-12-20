import { Layout } from '../components/Layout'
import { InlineMarkdown } from '../components/InlineMarkdown'
import { profile } from '../data/profile'

export function HomePage() {
  return (
    <Layout isHome>
      <header className="flex items-center gap-5 sm:gap-6 mb-10">
        <img
          src={profile.portrait}
          alt={profile.name}
          width={96}
          height={96}
          decoding="async"
          fetchPriority="high"
          className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover shrink-0 border border-neutral-200"
        />
        <div>
          <h1 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-950">
            {profile.greeting}
          </h1>
          {profile.headline && (
            <p className="mt-1 text-sm sm:text-base text-neutral-500">
              {profile.headline}
            </p>
          )}
        </div>
      </header>

      <div className="space-y-5 text-base leading-7 text-neutral-800">
        {profile.bioParagraphs.map((paragraph, idx) => (
          <p key={idx}>
            <InlineMarkdown text={paragraph} />
          </p>
        ))}

        <p>
          {profile.consulting.short}{' '}
          <a
            href={profile.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="prose-link"
          >
            {profile.bookingCta}
          </a>{' '}
          if you would like to collaborate.
        </p>

        <p className="pt-2 text-neutral-600">
          You can also find me on{' '}
          {profile.socials.map((social, idx) => {
            const sep =
              idx === profile.socials.length - 1
                ? '.'
                : idx === profile.socials.length - 2
                  ? ', and '
                  : ', '
            return (
              <span key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="prose-link"
                >
                  {social.label}
                </a>
                {sep}
              </span>
            )
          })}
        </p>
      </div>
    </Layout>
  )
}
