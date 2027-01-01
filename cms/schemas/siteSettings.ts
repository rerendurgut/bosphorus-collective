import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'siteSettings',
  title: 'Section Copy (The Season Ahead)',
  type: 'document',
  fields: [
    defineField({ name: 'calEyebrowEn', title: 'Eyebrow (English)', type: 'string', initialValue: 'Upcoming Calendar' }),
    defineField({ name: 'calEyebrowTr', title: 'Eyebrow (Turkish)', type: 'string', initialValue: 'Yaklaşan Takvim' }),
    defineField({ name: 'calHeadlineEn', title: 'Headline (English)', type: 'string', initialValue: 'The Season Ahead.' }),
    defineField({ name: 'calHeadlineTr', title: 'Headline (Turkish)', type: 'string', initialValue: 'Önümüzdeki Sezon.' }),
    defineField({
      name: 'calSubcopyEn',
      title: 'Subcopy (English)',
      type: 'text',
      rows: 2,
      initialValue: 'Upcoming flagship conferences, academic programs, and exhibition platforms. Confirmed 2027 dates will be announced soon.',
    }),
    defineField({
      name: 'calSubcopyTr',
      title: 'Subcopy (Turkish)',
      type: 'text',
      rows: 2,
      initialValue: 'Yaklaşan amiral konferanslar, akademik programlar ve fuar platformları. Kesinleşen 2027 tarihleri yakında açıklanacaktır.',
    }),
  ],
})
