import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'upcomingEvent',
  title: 'Upcoming Event (The Season Ahead)',
  type: 'document',
  fields: [
    defineField({
      name: 'titleEn',
      title: 'Event Title (English)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'titleTr',
      title: 'Event Title (Turkish)',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'dateLabelEn',
      title: 'Date Label (English)',
      description: 'Example: DEC 3–6, 2027 or 2027 · TBA',
      type: 'string',
      initialValue: '2027 · TBA',
    }),
    defineField({
      name: 'dateLabelTr',
      title: 'Date Label (Turkish)',
      description: 'Example: 3–6 ARALIK 2027 or 2027 · YAKINDA',
      type: 'string',
      initialValue: '2027 · YAKINDA',
    }),
    defineField({
      name: 'locationEn',
      title: 'Location (English)',
      description: 'Example: Belek, Antalya or Istanbul, Türkiye',
      type: 'string',
    }),
    defineField({
      name: 'locationTr',
      title: 'Location (Turkish)',
      description: 'Örnek: Belek, Antalya veya İstanbul, Türkiye',
      type: 'string',
    }),
    defineField({
      name: 'statusKey',
      title: 'Status Badge',
      type: 'string',
      options: {
        list: [
          { title: 'Open', value: 'open' },
          { title: 'Limited', value: 'limited' },
          { title: 'Announcing Soon', value: 'tba' },
        ],
        layout: 'radio',
      },
      initialValue: 'tba',
    }),
    defineField({
      name: 'pillar',
      title: 'Pillar',
      type: 'string',
      options: {
        list: [
          { title: 'BC Events', value: 'BC Events' },
          { title: 'BC Academics', value: 'BC Academics' },
          { title: 'BC Expo', value: 'BC Expo' },
        ],
        layout: 'radio',
      },
      initialValue: 'BC Events',
    }),
    defineField({
      name: 'ctaLabelEn',
      title: 'Button Text (English)',
      type: 'string',
      initialValue: 'Request Pack',
    }),
    defineField({
      name: 'ctaLabelTr',
      title: 'Button Text (Turkish)',
      type: 'string',
      initialValue: 'Dosya Talep Et',
    }),
    defineField({
      name: 'actionType',
      title: 'Where Clicking Goes',
      type: 'string',
      options: {
        list: [
          { title: 'Go to a Link / Page', value: 'link' },
          { title: 'Open Inquiry Form', value: 'inquiry' },
          { title: 'Open Details Popup', value: 'details' },
        ],
        layout: 'radio',
      },
      initialValue: 'inquiry',
    }),
    defineField({
      name: 'actionUrl',
      title: 'Target Link or Subpage Path',
      description: 'Paste a full URL (https://...) or a site page path (/sankocop31).',
      type: 'string',
      hidden: ({ document }) => document?.actionType !== 'link',
    }),
    defineField({
      name: 'openInNewTab',
      title: 'Open Link in New Tab',
      type: 'boolean',
      initialValue: false,
      hidden: ({ document }) => document?.actionType !== 'link',
    }),
    defineField({
      name: 'detailsVenue',
      title: 'Venue (Popup)',
      type: 'string',
      hidden: ({ document }) => document?.actionType !== 'details',
    }),
    defineField({
      name: 'detailsSpecsEn',
      title: 'Key Specs (English)',
      type: 'array',
      hidden: ({ document }) => document?.actionType !== 'details',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Label', type: 'string' },
            { name: 'value', title: 'Value', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'detailsSpecsTr',
      title: 'Key Specs (Turkish)',
      type: 'array',
      hidden: ({ document }) => document?.actionType !== 'details',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'label', title: 'Etiket', type: 'string' },
            { name: 'value', title: 'Değer', type: 'string' },
          ],
        },
      ],
    }),
    defineField({
      name: 'detailsHighlightsEn',
      title: 'Bullet Highlights (English)',
      type: 'array',
      hidden: ({ document }) => document?.actionType !== 'details',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'detailsHighlightsTr',
      title: 'Bullet Highlights (Turkish)',
      type: 'array',
      hidden: ({ document }) => document?.actionType !== 'details',
      of: [{ type: 'string' }],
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
      dateLabel: 'dateLabelEn',
      location: 'locationEn',
      pillar: 'pillar',
    },
    prepare({ title, dateLabel, location, pillar }) {
      return {
        title: title || 'Untitled Event',
        subtitle: [dateLabel, location, pillar].filter(Boolean).join(' · '),
      }
    },
  },
})
