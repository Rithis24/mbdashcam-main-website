import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'channelPartner',
  title: 'Channel Partner & OEM',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Partner / Company Name',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'category',
      title: 'Partner Category',
      type: 'string',
      description: 'e.g. Coach & Bus Body Builders, Logistics & Fleet Network, Transport Integration'
    }),
    defineField({
      name: 'subtitle',
      title: 'Partnership Scope / Tagline',
      type: 'string'
    }),
    defineField({
      name: 'description',
      title: 'Collaboration Description',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'logo',
      title: 'Partner Brand Logo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'websiteUrl',
      title: 'Partner Official Website Link',
      type: 'url'
    }),
    defineField({
      name: 'sortOrder',
      title: 'Display Sort Order',
      type: 'number',
      initialValue: 0
    })
  ],
  orderings: [
    {
      title: 'Display Sort Order',
      name: 'sortOrderAsc',
      by: [{ field: 'sortOrder', direction: 'asc' }]
    }
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'category',
      media: 'logo'
    }
  }
});
