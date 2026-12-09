import Content from './big-picture.mdx'
import { mdxComponents } from '../components/Mdx'

export function BigPicture() {
  return (
    <div className="prose">
      <Content components={mdxComponents} />
    </div>
  )
}
