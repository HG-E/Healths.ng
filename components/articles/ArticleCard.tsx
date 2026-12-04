import Link from 'next/link'
import Image from 'next/image'
import { Check } from 'lucide-react'
import { CATEGORY_LABELS, type ArticleMeta } from '@/lib/content/articles'
import { getReviewer } from '@/lib/content/site'
import { formatShortDate } from '@/lib/utils/formatDate'
import { initials } from '@/components/site/ui'
import { cn } from '@/lib/utils'

const GRADIENTS = [
  'from-brand-teal-dark to-brand-teal',
  'from-brand-teal to-brand-green',
  'from-brand-charcoal to-brand-teal-dark',
]

export function ArticleCard({ article, index = 0 }: { article: ArticleMeta; index?: number }) {
  const reviewer = getReviewer(article.reviewer)
  const author = article.author ?? 'Healths.ng'
  const category = article.category ? CATEGORY_LABELS[article.category] : undefined

  return (
    <article className="h-full">
      <Link
        href={`/articles/${article.slug}`}
        className="group flex h-full flex-col overflow-hidden rounded-xl border bg-white transition-colors duration-150 hover:border-brand-teal"
      >
        <div className={cn('relative aspect-[16/9] bg-gradient-to-br', GRADIENTS[index % GRADIENTS.length])}>
          {article.coverImage && (
            <Image
              src={article.coverImage}
              alt=""
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2.5 p-5">
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-brand-teal">
            {category ? `${category} · ` : ''}
            {article.readingTimeMinutes} min
          </span>
          <h3 className="line-clamp-2 font-display text-xl font-bold leading-snug group-hover:text-brand-teal">
            {article.title}
          </h3>
          <div className="mt-auto flex items-center gap-2 pt-1 text-sm text-brand-slate">
            <span aria-hidden="true" className="relative flex size-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-teal-50 text-[10px] font-bold text-brand-teal-dark">
              {article.authorAvatar ? <Image src={article.authorAvatar} alt="" fill className="object-cover" sizes="28px" /> : initials(author)}
            </span>
            <span>
              {author}
              {article.publishedAt && ` · ${formatShortDate(article.publishedAt)}`}
            </span>
          </div>
          {reviewer && (
            <span className="flex items-center gap-1.5 text-[13px] font-bold text-brand-teal-dark">
              <Check size={14} strokeWidth={3} className="text-brand-green" aria-hidden="true" />
              Reviewed by {reviewer.name}
            </span>
          )}
        </div>
      </Link>
    </article>
  )
}
