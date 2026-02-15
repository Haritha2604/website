import { Container, Layout } from 'components'
import { Glossary, Navigation_V2 } from 'lib/types'
import Link from 'next/link'

import Seo from '../Seo'
import Wysiwyg from '../Wysiwyg'

type Props = {
  navigation: Navigation_V2
  term: Glossary
  related?: Glossary[] // same letter, excludes current term
}

export default function GlossaryTemplate({ navigation, term, related = [] }: Props) {
  const relatedSorted = [...related].sort((a, b) => a.word.localeCompare(b.word))
  const hasBlogLinks = (term.blogLinks?.length || 0) > 0
  const isExternal = (url: string) => /^https?:\/\//i.test(url)

  return (
    <>
      <Seo seo={term.seo} />
      <Layout preview={false} loading={false} navigation={navigation}>
        {/* HERO */}
        <div className="bg-gradient-to-b from-background_light_blue/60 via-white to-white">
          <Container>
            <div className="py-[20px] text-center">
              <h1 className="title mb-[8px] text-dark_blue">{term.word}</h1>
              {/* Optional subtitle: could map from a short field if added in schema */}
            </div>
          </Container>
        </div>

        {/* CONTENT CARD */}
        <Container>
          <div className="-mt-[30px] grid grid-cols-1 gap-[32px] rounded-[12px] bg-white px-[20px] py-[24px] shadow-[0_2px_20px_rgba(0,0,0,0.08)] desktop:grid-cols-[minmax(0,1fr)_340px] desktop:px-[40px] desktop:py-[32px]">
            {/* Left column */}
            <div>
              <Link
                href={`/glossary/${term.letterGroup}`}
                className="mb-[16px] inline-block text-dark_blue underline underline-offset-2"
              >
                &lt; Back To Glossary
              </Link>

              <h2 className="title mb-[12px]">{term.word}</h2>

              {/* If you decide to use images here, uncomment and render with SanityImage like blogs */}
              {/* {term?.image?.asset && (
                <div className="mb-[20px]">
                  <SanityImage {...term.image} />
                </div>
              )} */}

              <div className="main_text_big_regular text-dark_blue_3">
                <Wysiwyg content={term.description as any} />
              </div>

              {hasBlogLinks && (
                <div className="mt-[24px] border-t border-dark_blue/10 pt-[20px]">
                  <div className="button_semibold mb-[10px] text-dark_blue">Related Blogs</div>
                  <div className="flex flex-col gap-[10px]">
                    {term.blogLinks?.map((link) => (
                      <a
                        key={link._key || link.url}
                        href={link.url}
                        className="text-dark_blue underline underline-offset-2 hover:text-dark_blue_3"
                        rel={isExternal(link.url) ? 'noopener noreferrer' : undefined}
                        target={isExternal(link.url) ? '_blank' : undefined}
                      >
                        {link.title}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right sidebar */}
            <aside className="desktop:sticky desktop:top-[120px]">
              <div className="rounded-[10px] bg-background_light_blue p-[20px]">
                <div className="button_semibold mb-[12px] text-dark_blue">Related Terms</div>
                <div className="flex max-h-[520px] flex-col gap-[10px] overflow-auto pr-[6px]">
                  {relatedSorted.map((it) => (
                    <Link
                      key={it._id}
                      href={`/glossary/${it.letterGroup}/${it.slug}`}
                      className="underline-offset-2 hover:underline"
                    >
                      {it.word}
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </Layout>
    </>
  )
}
