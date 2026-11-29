import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'photoGalleryItem',
  title: 'Photo Gallery Item',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Photo Title',
      type: 'string',
      description: 'Concise caption describing the vehicle installation or hardware view.',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'category',
      title: 'Filter Category',
      type: 'string',
      options: {
        list: [
          { title: 'Bus & Coach Fitments', value: 'bus' },
          { title: 'AI DMS & ADAS', value: 'dms' },
          { title: 'Radar & Sensors', value: 'sensors' },
          { title: 'Hardware Anatomy', value: 'hardware' },
          { title: 'Motorcycles & Two-Wheelers', value: 'bike' }
        ],
        layout: 'dropdown'
      },
      initialValue: 'bus',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'categoryLabel',
      title: 'Display Badge Label',
      type: 'string',
      description: 'Optional badge override shown on cards (e.g. Bus & Coach Installation).'
    }),
    defineField({
      name: 'image',
      title: 'Photo / Installation Image',
      type: 'image',
      options: { hotspot: true },
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative Text (Accessibility)',
          type: 'string',
          description: 'Briefly describe the photo for screen readers and SEO.'
        })
      ],
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'description',
      title: 'Installation Description',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'specs',
      title: 'Technical Fitment Highlights',
      type: 'array',
      of: [{ type: 'string' }],
      description: 'Short bullet highlights shown in the photo detail modal and card.'
    }),
    defineField({
      name: 'eventOrProject',
      title: 'Associated Fleet Project / Depot',
      type: 'string',
      description: 'Optional fleet deployment or depot reference.'
    }),
    defineField({
      name: 'date',
      title: 'Capture Date',
      type: 'date'
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display Sort Order',
      type: 'number',
      initialValue: 0
    }),
    defineField({
      name: 'featured',
      title: 'Featured Fitment',
      type: 'boolean',
      initialValue: false
    }),
    defineField({
      name: 'published',
      title: 'Published on Website',
      type: 'boolean',
      description: 'Uncheck to keep stored in Studio without showing on the public photo gallery.',
      initialValue: true
    })
  ],
  orderings: [
    {
      title: 'Display Sort Order',
      name: 'sortOrderAsc',
      by: [
        { field: 'sortOrder', direction: 'asc' },
        { field: '_createdAt', direction: 'desc' }
      ]
    }
  ],
  preview: {
    select: {
      title: 'title',
      category: 'category',
      categoryLabel: 'categoryLabel',
      published: 'published',
      media: 'image'
    },
    prepare({ title, category, categoryLabel, published, media }) {
      const status = published === false ? ' [Hidden]' : '';
      return {
        title: title || 'Untitled Photo',
        subtitle: `${categoryLabel || category || 'Gallery'}${status}`,
        media
      };
    }
  }
});
