import BlogTemplate, { BlogTemplateProps } from 'components/Blog/BlogTemplate'

export default function BlogPreviewPage(props: BlogTemplateProps) {
  return <BlogTemplate preview loading={false} page={props.page} navigation={props.navigation} />
}
