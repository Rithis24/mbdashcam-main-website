import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'videoRecord',
  title: 'Video Vault Demonstration',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Video Title',
      type: 'string',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'type',
      title: 'Video Source Type',
      type: 'string',
      options: {
        list: [
          { title: 'Self-Hosted Vault MP4', value: 'local' },
          { title: 'YouTube Stream', value: 'external' }
        ],
        layout: 'radio'
      },
      initialValue: 'external'
    }),
    defineField({
      name: 'category',
      title: 'Vehicle & Testing Category',
      type: 'string',
      description: 'e.g. Bus & Fleet Telematics, AI Safety & DMS, Two-Wheeler Dashcam'
    }),
    defineField({
      name: 'duration',
      title: 'Duration Display',
      type: 'string',
      description: 'e.g. 3:45 Min, 36 Seconds'
    }),
    defineField({
      name: 'badge',
      title: 'Highlight Badge Label',
      type: 'string',
      description: 'e.g. 4G CLOUD TELEMATICS, AI DMS PROMPTS'
    }),
    defineField({
      name: 'resolution',
      title: 'Resolution / Feed Specification',
      type: 'string',
      initialValue: '1080P Full HD'
    }),
    defineField({
      name: 'route',
      title: 'Testing Route / Scenario Location',
      type: 'string'
    }),
    defineField({
      name: 'desc',
      title: 'Demonstration Summary',
      type: 'text',
      rows: 3
    }),
    defineField({
      name: 'poster',
      title: 'Thumbnail Poster Image',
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
      name: 'videoFile',
      title: 'Self-Hosted Video File (MP4 / WebM)',
      type: 'file',
      options: { accept: 'video/mp4,video/webm' },
      description: 'Upload actual demonstration MP4 file for Self-Hosted Vault videos.'
    }),
    defineField({
      name: 'embedUrl',
      title: 'YouTube Embed URL (For External Streams)',
      type: 'url',
      description: 'e.g. https://www.youtube-nocookie.com/embed/5qap5aO4i9A'
    }),
    defineField({
      name: 'externalUrl',
      title: 'Direct Video URL',
      type: 'url'
    }),
    defineField({
      name: 'keyPoints',
      title: 'Demonstrated Technical Capabilities',
      type: 'array',
      of: [{ type: 'string' }]
    }),
    defineField({
      name: 'featuredOnHome',
      title: 'Show in Homepage Video Showcase',
      type: 'boolean',
      initialValue: true
    }),
    defineField({
      name: 'published',
      title: 'Published on Website',
      type: 'boolean',
      initialValue: true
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
      subtitle: 'category',
      published: 'published',
      media: 'poster'
    },
    prepare({ title, subtitle, published, media }) {
      const status = published === false ? 'Hidden' : 'Published';
      return {
        title: title || 'Video Demonstration',
        subtitle: `${subtitle || 'Video Vault'} • ${status}`,
        media
      };
    }
  }
});
