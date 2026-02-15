import { Card, Flex } from '@sanity/ui'
import AuthorAvatar from 'components/Avatar'
import type { Person } from 'lib/types'

export default function AuthorAvatarPreviewPane(props: Person) {
  return (
    <Card padding={6}>
      <Flex justify="center">
        <AuthorAvatar {...props} />
      </Flex>
    </Card>
  )
}
