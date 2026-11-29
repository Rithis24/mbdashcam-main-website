import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'testimonial',
  title: 'Customer Review & Rating',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Reviewer Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'role',
      title: 'Designation / Title',
      type: 'string',
      description: 'e.g. Fleet Operations Director, Transport Superintendent'
    }),
    defineField({
      name: 'company',
      title: 'Company / Fleet Operator',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'location',
      title: 'City & State',
      type: 'string',
      description: 'e.g. Coimbatore, Tamil Nadu'
    }),
    defineField({
      name: 'rating',
      title: 'Star Rating (1–5)',
      type: 'number',
      initialValue: 5,
      validation: (Rule) => Rule.min(1).max(5)
    }),
    defineField({
      name: 'product',
      title: 'Equipped Hardware System',
      type: 'string',
      description: 'e.g. MB Bus Black Box Smart (Dual 1080P)'
    }),
    defineField({
      name: 'vehiclesEquipped',
      title: 'Fleet Volume Note',
      type: 'string',
      description: 'e.g. 45 Buses, 80 Trailers'
    }),
    defineField({
      name: 'content',
      title: 'Review Testimonial Text',
      type: 'text',
      rows: 4,
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'verified',
      title: 'Verified Commercial Client',
      type: 'boolean',
      initialValue: true
    })
  ],
  preview: {
    select: {
      title: 'name',
      company: 'company',
      rating: 'rating'
    },
    prepare({ title, company, rating }) {
      return {
        title: title || 'Customer Review',
        subtitle: `${company || 'Commercial Fleet'} • ${rating || 5}★`
      };
    }
  }
});
