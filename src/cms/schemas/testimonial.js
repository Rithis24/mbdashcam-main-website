import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'testimonial',
  title: 'Customer Review & Rating',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Customer Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'role',
      title: 'Customer Designation (Optional)',
      type: 'string',
      description: 'e.g. Fleet Operations Director, Transport Superintendent'
    }),
    defineField({
      name: 'company',
      title: 'Company Name (Optional)',
      type: 'string'
    }),
    defineField({
      name: 'location',
      title: 'City & State (Optional)',
      type: 'string',
      description: 'e.g. Coimbatore, Tamil Nadu'
    }),
    defineField({
      name: 'customerImage',
      title: 'Customer Image (Optional)',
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
      name: 'rating',
      title: 'Rating (1–5 Stars)',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.required().integer().min(1).max(5)
    }),
    defineField({
      name: 'category',
      title: 'Review Category (Optional)',
      type: 'string',
      description: 'e.g. Bus Fleet, Logistics, School Transport, Car Dashcam'
    }),
    defineField({
      name: 'product',
      title: 'Equipped Hardware System (Optional)',
      type: 'string',
      description: 'e.g. MB Bus Black Box Smart'
    }),
    defineField({
      name: 'vehiclesEquipped',
      title: 'Fleet Volume Note (Optional)',
      type: 'string',
      description: 'e.g. 45 Buses, 80 Trailers'
    }),
    defineField({
      name: 'content',
      title: 'Review Text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'verified',
      title: 'Verified Commercial Client Badge',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'published',
      title: 'Published on Website',
      type: 'boolean',
      description: 'Turn off to hide this review from the public website without deleting it.',
      initialValue: true
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first in the carousel.',
      initialValue: 0
    })
  ],
  orderings: [
    {
      title: 'Display Order',
      name: 'sortOrderAsc',
      by: [
        { field: 'sortOrder', direction: 'asc' },
        { field: '_createdAt', direction: 'desc' }
      ]
    }
  ],
  preview: {
    select: {
      title: 'name',
      company: 'company',
      rating: 'rating',
      published: 'published',
      media: 'customerImage'
    },
    prepare({ title, company, rating, published, media }) {
      const status = published === false ? 'Hidden' : 'Published';
      return {
        title: title || 'Customer Review',
        subtitle: `${company || 'Independent Customer'} • ${rating || 5}★ • ${status}`,
        media
      };
    }
  }
});
