import { defineType } from 'sanity'

import simpleCtaPanel from 'schemas/pages/simpleCtaPanel'

import { anchorField, classNameField } from './shared/baseFields'

const basePanel = simpleCtaPanel()

export default defineType({
  ...basePanel,
  hidden: undefined,
  fields: [anchorField, classNameField, ...(basePanel.fields || [])],
})
