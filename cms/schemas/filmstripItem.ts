import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'filmstripItem',
  title: 'Filmstrip Item & Photo Gallery',
  type: 'document',
  fields: [
    defineField({
      name: 'titleEn',
      title: 'Title (English)',
      description: 'Shown on the filmstrip frame and at the top of the lightbox.',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleTr',
      title: 'Title (Turkish)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'locationEn',
      title: 'Location (English)',
      description: 'Shown subtly on the filmstrip card and lightbox header.',
      type: 'string',
    }),
    defineField({
      name: 'locationTr',
      title: 'Location (Turkish)',
      description: 'Filmstrip kartında ve galeri başlığında görünür.',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Short ID (auto-generated)',
      type: 'slug',
      options: { source: 'titleEn', maxLength: 64 },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover Photo (Shown in the Filmstrip)',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'gallery',
      title: 'Gallery Photos (5–10 Curated Highlights Recommended)',
      description: 'Opened in full-screen lightbox when visitors click this filmstrip frame.',
      type: 'array',
      of: [
        {
          type: 'image',
          options: { hotspot: true },
          fields: [
            { name: 'captionEn', title: 'Caption (English, optional)', type: 'string' },
            { name: 'captionTr', title: 'Caption (Turkish, optional)', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'order',
      title: 'Sort Order (Lower Shows First)',
      type: 'number',
      initialValue: 10,
    }),
  ],
  preview: {
    select: {
      title: 'titleEn',
      location: 'locationEn',
      media: 'coverImage',
      gallery: 'gallery',
    },
    prepare({ title, location, media, gallery }) {
      const count = Array.isArray(gallery) ? gallery.length : 0
      const photoLabel = count > 0 ? `${count} gallery photo${count === 1 ? '' : 's'}` : 'Cover photo only'
      return {
        title: title || 'Untitled Gallery',
        subtitle: [location, photoLabel].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
