import { media } from 'sanity-plugin-media'

interface GridComponent {
  type: 'grid'
  columns: number
  rows: number
  medias: any
}

export default function GridComponent(props: GridComponent) {
  const { columns, rows, medias } = props

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`,
      }}
    >
      {medias.map((media: any, index: number) => (
        <div
          key={index}
          style={{
            gridColumn: `span ${media.columns}`,
            gridRow: `span ${media.rows}`,
          }}
        >
          <img src={media.url} alt={media.alt} />
        </div>
      ))}
    </div>
  )
}
