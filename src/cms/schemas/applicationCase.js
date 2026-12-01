import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'applicationCase',
  title: 'Application & Fleet Solution',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Application Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'slug',
      title: 'Section Anchor / Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      description: 'Used for deep links such as /applications/school-buses or /applications/public-transport.',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'tagline',
      title: 'Tagline',
      type: 'string'
    }),
    defineField({
      name: 'badge',
      title: 'Badge Label',
      type: 'string'
    }),
    defineField({
      name: 'icon',
      title: 'Lucide Icon Name',
      type: 'string',
      description: 'e.g. Bus, Truck, Bike, Car, Activity, ShieldCheck',
      initialValue: 'Bus'
    }),
    defineField({
      name: 'image',
      title: 'Showcase Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text',
          type: 'string'
        })
      ]
    }),
    defineField({
      name: 'challenges',
      title: 'Operational Challenges',
      type: 'array',
      of: [{ type: 'string' }]
    }),
    defineField({
      name: 'solution',
      title: 'Recommended Solution Summary',
      type: 'text',
      rows: 4
    }),
    defineField({
      name: 'recommendedProducts',
      title: 'Recommended Products (Catalogue References)',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'product' }] }]
    }),
    defineField({
      name: 'ctaLabel',
      title: 'CTA Button Label',
      type: 'string',
      initialValue: 'Request Deployment Quote'
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display Order',
      type: 'number',
      initialValue: 0
    }),
    defineField({
      name: 'published',
      title: 'Published on Website',
      type: 'boolean',
      initialValue: true
    })
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'sortOrderAsc',
      by: [{ field: 'sortOrder', direction: 'asc' }]
    }
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'tagline',
      published: 'published',
      media: 'image'
    },
    prepare({ title, subtitle, published, media }) {
      const status = published === false ? 'Hidden' : 'Published';
      return {
        title: title || 'Application Case',
        subtitle: `${subtitle || 'Fleet Solution'} • ${status}`,
        media
      };
    }
  }
});
