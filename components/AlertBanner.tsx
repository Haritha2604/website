/* eslint-disable @next/next/no-html-link-for-pages */
import Container from 'components/Container'
import { useSyncExternalStore } from 'react'
import { useI18n } from '@/utils/i18n'

const subscribe = () => () => {}

export default function Alert({ preview, loading }: { preview?: boolean; loading?: boolean }) {
  const { t } = useI18n()
  const shouldShow = useSyncExternalStore(
    subscribe,
    () => window.top === window,
    () => false,
  )
  if (!shouldShow || !preview) return null
  return (
    <div
      className={`${
        loading ? 'animate-pulse' : ''
      } border-accent-7 bg-accent-7 border-b text-white`}
    >
      <Container>
        <div className="py-2 text-center text-sm">
          {'Previewing drafts. '}
          <a
            href="/api/disable-draft"
            className="hover:text-cyan underline transition-colors duration-200"
          >
            {t('back_to_published')}
          </a>
        </div>
      </Container>
    </div>
  )
}
