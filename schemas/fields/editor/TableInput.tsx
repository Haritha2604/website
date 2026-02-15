import React from 'react'

interface Row {
  cells: string[]
}

interface TableProps {
  data: {
    rows: Row[]
    firstRowIsHeader?: boolean
    firstColumnIsHeader?: boolean
    columnWidths?: string[]
  }
}

const TableInput: React.FC<TableProps> = ({ data }) => {
  const { rows, firstRowIsHeader, firstColumnIsHeader, columnWidths } = data as any
  if (!rows) {
    return null
  }

  const numColumns = rows[0]?.cells?.length || 1
  // Use columnWidths from data if present, otherwise fallback to equal width
  const widths =
    columnWidths && columnWidths.length
      ? columnWidths
      : Array(numColumns).fill(`${100 / numColumns}%`)

  // A single class for all cells, handles borders perfectly.
  const cellClasses = 'border border-black p-2'

  return (
    <div className="overflow-x-auto">
      <table className="w-full table-fixed border-collapse">
        <tbody>
          {rows.map((row: Row, rowIndex: number) => {
            const rowClasses = [
              // Horizontal lines for all styles
              'border-b border-black last:border-b-0',
            ]

            return (
              <tr key={rowIndex} className={rowClasses.join(' ')}>
                {row.cells.map((cell: string, cellIndex: number) => {
                  const isHeader =
                    (firstRowIsHeader && rowIndex === 0) || (firstColumnIsHeader && cellIndex === 0)

                  if (
                    firstRowIsHeader &&
                    firstColumnIsHeader &&
                    rowIndex === 0 &&
                    cellIndex === 0
                  ) {
                    return (
                      <td
                        key={cellIndex}
                        className={cellClasses}
                        style={{
                          width: widths[cellIndex] || 'auto',
                        }}
                      >
                        {cell}
                      </td>
                    )
                  }

                  if (isHeader) {
                    return (
                      <th
                        key={cellIndex}
                        className={`${cellClasses} footer_title_big text-left font-bold`}
                        style={{
                          width: widths[cellIndex] || 'auto',
                        }}
                      >
                        {cell}
                      </th>
                    )
                  }

                  return (
                    <td
                      key={cellIndex}
                      className={cellClasses}
                      style={{
                        width: widths[cellIndex] || 'auto',
                      }}
                    >
                      {cell}
                    </td>
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default TableInput
