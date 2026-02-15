import { defineArrayMember } from 'sanity'

const tableSchema = defineArrayMember({
  name: 'table',
  title: 'Table',
  type: 'object',
  fields: [
    {
      name: 'firstRowIsHeader',
      title: 'Make first row a header (bold)',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'firstColumnIsHeader',
      title: 'Make first column a header (bold)',
      type: 'boolean',
      initialValue: false,
    },
    {
      name: 'rows',
      type: 'array',
      title: 'Rows',
      of: [
        {
          type: 'object',
          title: 'Row',
          fields: [
            {
              name: 'cells',
              type: 'array',
              title: 'Cells',
              of: [
                {
                  type: 'string',
                  title: 'Cell',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'columnWidths',
      type: 'array',
      of: [{ type: 'string' }],
      title: 'Column Widths (e.g., 200px, 30%)',
    },
  ],
  preview: {
    select: {
      rows: 'rows',
    },
    prepare({ rows }) {
      if (!rows || rows.length === 0) {
        return {
          title: 'Table (empty)',
          subtitle: 'No rows',
        }
      }
      const firstRow = rows[0]?.cells?.join(' | ') || ''
      const rowCount = rows.length
      return {
        title: `Table (${rowCount} row${rowCount > 1 ? 's' : ''})`,
        subtitle: firstRow,
      }
    },
  },
})

export default tableSchema
