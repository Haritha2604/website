import Link from 'next/link'
import buildUrl from 'utils/buildUrl'

interface RelatedContentProp {
  title: string
  relatedContents: {
    title: string
  }[]
}
const styles = {
  cardContainer: 'w-full flex flex-col gap-[30px] shadow-lg p-[40px]',
  title: 'button_semibold text-dark_blue uppercase',
  article: 'flex flex-col gap-[20px]',
}
export default function RelatedContent(props: RelatedContentProp) {
  const { title, relatedContents } = props
  return (
    <div className={styles.cardContainer}>
      <h3 className={styles.title}>{title}</h3>
      {relatedContents.map((article) => (
        <Link
          key={article.title}
          className={styles.article}
          href={buildUrl({
            page: 'article',
            params: { slug: article.title },
          })}
        >
          <p>{article.title}</p>
        </Link>
      ))}
    </div>
  )
}
