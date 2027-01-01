import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'testimonial',
  title: 'Institutional Voice',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Person Name',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'quoteEn',
      title: 'Quote (English)',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'quoteTr',
      title: 'Quote (Turkish)',
      type: 'text',
      rows: 3,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'roleEn',
      title: 'Role & Institution (English)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'roleTr',
      title: 'Role & Institution (Turkish)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'avatar',
      title: 'Portrait or Institution Logo',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'isLogo',
      title: 'This image is a logo (adds white/stone padding inside circle)',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'order',
      title: 'Sort Order (Lower Shows First)',
      type: 'number',
      initialValue: 10,
    }),
  ],
  preview: {
    select: { title: 'name', subtitle: 'roleEn', media: 'avatar' },
  },
})
