import { defineConfig } from 'sanity'
import { structureTool } from 'sanity/structure'
import { schemaTypes } from './schemas'

export default defineConfig({
  name: 'default',
  title: 'Bosphorus Collective Studio',
  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'ckcfsck3',
  dataset: 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Website Content')
          .items([
            S.listItem()
              .title('Upcoming Calendar (The Season Ahead)')
              .child(S.documentTypeList('upcomingEvent').title('Upcoming Calendar (The Season Ahead)')),
            S.listItem()
              .title('Cinematic Filmstrip & Galleries')
              .child(S.documentTypeList('filmstripItem').title('Cinematic Filmstrip & Galleries')),
            S.listItem()
              .title('Institutional Voices (Testimonials)')
              .child(S.documentTypeList('testimonial').title('Institutional Voices (Testimonials)')),
            S.listItem()
              .title('Partners Marquee')
              .child(S.documentTypeList('partner').title('Partners Marquee')),
            S.divider(),
            S.listItem()
              .title('Section Copy (The Season Ahead)')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings')
                  .title('Section Copy (The Season Ahead)')
              ),
          ]),
    }),
  ],
  schema: {
    types: schemaTypes,
  },
})
