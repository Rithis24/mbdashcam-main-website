import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'certificate',
  title: 'Certificate & Compliance Standard',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Certificate / Standard Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'issuingAuthority',
      title: 'Issuing Body / Department',
      type: 'string',
      description: 'e.g. Bureau of Indian Standards (BIS), Ministry of MSME, ISO'
    }),
    defineField({
      name: 'badgeImage',
      title: 'Official Logo / Emblem Badge',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'documentPdf',
      title: 'Full Certificate Document (PDF / Scan)',
      type: 'file',
      options: { accept: 'application/pdf,image/*' }
    }),
    defineField({
      name: 'registrationNumber',
      title: 'Registration / License Number',
      type: 'string'
    }),
    defineField({
      name: 'description',
      title: 'Compliance Scope & Details',
      type: 'text',
      rows: 3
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
      title: 'title',
      subtitle: 'issuingAuthority',
      media: 'badgeImage'
    }
  }
});
