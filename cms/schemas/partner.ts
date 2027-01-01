import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'partner',
  title: 'Partner Logo',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Partner / Institution Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'logo',
      title: 'Logo (SVG or transparent PNG)',
      description: 'Displayed automatically in monochrome to match both Dark and Light Mode.',
      type: 'image',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Sort Order (Lower Shows First)',
      type: 'number',
      initialValue: 10,
    }),
  ],
  preview: {
    select: { title: 'name', media: 'logo' },
  },
})
