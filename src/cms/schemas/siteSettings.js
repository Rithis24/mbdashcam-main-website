import { defineType, defineField } from 'sanity';

function createQuickLinkField({ name, title, defaultLabel, defaultSortOrder, urlExample }) {
  return defineField({
    name,
    title,
    type: 'object',
    options: { collapsible: true, collapsed: false },
    fields: [
      defineField({
        name: 'label',
        title: 'Button Label',
        type: 'string',
        initialValue: defaultLabel,
        validation: (Rule) => Rule.required()
      }),
      defineField({
        name: 'url',
        title: 'Destination URL',
        type: 'url',
        description: `Enter a full http(s):// URL (or internal path e.g. /downloads). Leave blank to hide this button. Example: ${urlExample}`,
        validation: (Rule) =>
          Rule.uri({
            allowRelative: true,
            scheme: ['http', 'https']
          })
      }),
      defineField({
        name: 'enabled',
        title: 'Enable Button',
        type: 'boolean',
        description: 'Turn off to hide this button on the homepage.',
        initialValue: true
      }),
      defineField({
        name: 'openInNewTab',
        title: 'Open in New Tab',
        type: 'boolean',
        description: 'Open destination link in a new browser tab.',
        initialValue: true
      }),
      defineField({
        name: 'sortOrder',
        title: 'Display Order',
        type: 'number',
        description: 'Optional display order (lower numbers appear first).',
        initialValue: defaultSortOrder
      })
    ]
  });
}

export default defineType({
  name: 'siteSettings',
  title: 'Global Website Settings',
  type: 'document',
  groups: [
    { name: 'brand', title: 'Brand & Identity', default: true },
    { name: 'contact', title: 'Contact & Locations' },
    { name: 'navigation', title: 'Header & Quick Links' },
    { name: 'footer', title: 'Footer' },
    { name: 'modals', title: 'Modals & Utility Labels' },
    { name: 'seo', title: 'SEO & Social Metadata' }
  ],
  fields: [
    defineField({
      name: 'companyName',
      title: 'Company Name',
      type: 'string',
      group: 'brand',
      initialValue: 'MB Automotives India',
      validation: (Rule) => Rule.required()
    }),
    defineField({
      name: 'legalEntity',
      title: 'Legal Entity Designation',
      type: 'string',
      group: 'brand',
      initialValue: 'MB Automotives India (A Unit of MetroBasket)'
    }),
    defineField({
      name: 'tagline',
      title: 'Corporate Tagline',
      type: 'string',
      group: 'brand',
      initialValue: 'Your Safety, Our Priority'
    }),
    defineField({
      name: 'operatingSince',
      title: 'Operating Since (Year)',
      type: 'number',
      group: 'brand',
      initialValue: 2019
    }),
    defineField({
      name: 'website',
      title: 'Primary Website Domain',
      type: 'string',
      group: 'brand',
      initialValue: 'www.mbdashcam.com'
    }),
    defineField({
      name: 'portalWebsite',
      title: 'Parent / Group Portal Website',
      type: 'string',
      group: 'brand',
      initialValue: 'www.metrobasket.in'
    }),
    defineField({
      name: 'logo',
      title: 'Header Brand Logo (Alternative)',
      type: 'image',
      group: 'brand',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
    }),
    defineField({
      name: 'logoIcon',
      title: 'Header Emblem / Favicon Icon',
      type: 'image',
      group: 'brand',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
    }),
    defineField({
      name: 'footerLogo',
      title: 'Footer Logo (Optional Override)',
      type: 'image',
      group: 'brand',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
    }),
    defineField({
      name: 'aboutHeroImage',
      title: 'Corporate Facility Feature Image',
      type: 'image',
      group: 'brand',
      options: { hotspot: true },
      fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
    }),
    defineField({
      name: 'defaultCatalogDocument',
      title: 'Default Catalogue PDF Document',
      type: 'reference',
      to: [{ type: 'downloadItem' }],
      group: 'brand',
      description: 'Linked by Header Catalog buttons and fallback datasheet/catalogue links.'
    }),
    defineField({
      name: 'defaultCatalogUrl',
      title: 'Default Catalogue URL Override (Optional)',
      type: 'string',
      group: 'brand'
    }),
    defineField({
      name: 'announcementBar',
      title: 'Global Announcement Banner (Optional)',
      type: 'object',
      group: 'brand',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'enabled', title: 'Show Announcement Bar', type: 'boolean', initialValue: false }),
        defineField({ name: 'text', title: 'Announcement Message', type: 'string' }),
        defineField({ name: 'linkLabel', title: 'Link Label (Optional)', type: 'string' }),
        defineField({ name: 'linkUrl', title: 'Link URL / Path (Optional)', type: 'string' })
      ]
    }),
    defineField({
      name: 'contact',
      title: 'Contact Information',
      type: 'object',
      group: 'contact',
      fields: [
        defineField({ name: 'salesPhone', title: 'Sales Inquiry Phone', type: 'string', initialValue: '+91 93601 01871' }),
        defineField({ name: 'supportPhone', title: 'Technical Support Phone', type: 'string', initialValue: '+91 88381 00080' }),
        defineField({ name: 'salesEmail', title: 'Sales Email', type: 'string', initialValue: 'sales@mbdashcam.com' }),
        defineField({ name: 'supportEmail', title: 'Support Email', type: 'string', initialValue: 'support@mbdashcam.com' }),
        defineField({ name: 'businessHours', title: 'Business Hours', type: 'string', initialValue: 'Monday – Saturday: 9:00 AM – 7:00 PM IST' }),
        defineField({ name: 'emergencySupport', title: 'Emergency Depot Support Note', type: 'string', initialValue: '24/7 Dedicated Depot Fleet Support' }),
        defineField({ name: 'whatsappUrl', title: 'WhatsApp Contact Link (Optional)', type: 'url' }),
        defineField({ name: 'whatsappLabel', title: 'WhatsApp Button Label', type: 'string', initialValue: 'WhatsApp Fleet Desk' })
      ]
    }),
    defineField({
      name: 'headquarters',
      title: 'Registered Headquarters Address',
      type: 'object',
      group: 'contact',
      fields: [
        defineField({ name: 'title', title: 'Facility Title', type: 'string', initialValue: 'Headquarters & Registered Facility' }),
        defineField({ name: 'address', title: 'Street Address', type: 'string', initialValue: '14/145, Niton Estate, Club Road' }),
        defineField({ name: 'city', title: 'City', type: 'string', initialValue: 'Kotagiri' }),
        defineField({ name: 'district', title: 'District', type: 'string', initialValue: 'The Nilgiris' }),
        defineField({ name: 'state', title: 'State', type: 'string', initialValue: 'Tamil Nadu' }),
        defineField({ name: 'pincode', title: 'Postal PIN Code', type: 'string', initialValue: '643217' }),
        defineField({ name: 'country', title: 'Country', type: 'string', initialValue: 'India' }),
        defineField({ name: 'googleMapsUrl', title: 'Google Maps Embed Link', type: 'url' })
      ]
    }),
    defineField({
      name: 'locations',
      title: 'Additional / Regional Office Locations',
      type: 'array',
      group: 'contact',
      description: 'Add or edit regional offices (such as Chennai) displayed alongside Headquarters.',
      of: [{
        type: 'object',
        fields: [
          defineField({ name: 'enabled', title: 'Show Location', type: 'boolean', initialValue: true }),
          defineField({ name: 'title', title: 'Facility Title', type: 'string' }),
          defineField({ name: 'address', title: 'Street Address', type: 'string' }),
          defineField({ name: 'city', title: 'City', type: 'string' }),
          defineField({ name: 'district', title: 'District (Optional)', type: 'string' }),
          defineField({ name: 'state', title: 'State', type: 'string' }),
          defineField({ name: 'pincode', title: 'PIN Code', type: 'string' }),
          defineField({ name: 'country', title: 'Country', type: 'string', initialValue: 'India' }),
          defineField({ name: 'googleMapsUrl', title: 'Google Maps Link (Optional)', type: 'url' }),
          defineField({ name: 'sortOrder', title: 'Sort Order', type: 'number', initialValue: 0 })
        ]
      }]
    }),
    defineField({
      name: 'homepageQuickLinks',
      title: 'Homepage Quick Links',
      type: 'object',
      group: 'navigation',
      description: 'Manage the Live Web View and Mobile App buttons shown immediately below the header on the homepage. A button is displayed only when enabled and given a valid URL.',
      options: { collapsible: true, collapsed: false },
      fields: [
        createQuickLinkField({
          name: 'liveWebView',
          title: 'Live Web View Button',
          defaultLabel: 'Live Web View',
          defaultSortOrder: 1,
          urlExample: 'https://fleet-portal.example.com'
        }),
        createQuickLinkField({
          name: 'mobileApp',
          title: 'Mobile App Button',
          defaultLabel: 'Mobile App',
          defaultSortOrder: 2,
          urlExample: 'https://play.google.com/store/apps/details?id=...'
        })
      ]
    }),
    defineField({
      name: 'headerSettings',
      title: 'Header Navigation & CTA Settings',
      type: 'object',
      group: 'navigation',
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: 'showCatalogButton', title: 'Show Catalog Button', type: 'boolean', initialValue: true }),
        defineField({ name: 'catalogButtonText', title: 'Catalog Button Label', type: 'string', initialValue: 'Catalog' }),
        defineField({ name: 'catalogButtonUrl', title: 'Catalog Button Link Override (Optional)', type: 'string' }),
        defineField({ name: 'showQuoteButton', title: 'Show Quote CTA Button', type: 'boolean', initialValue: true }),
        defineField({ name: 'quoteButtonText', title: 'Quote CTA Button Label', type: 'string', initialValue: 'Get Quote' }),
        defineField({ name: 'mobileQuoteButtonText', title: 'Mobile Drawer Quote Label', type: 'string', initialValue: 'Request Fleet Quotation' }),
        defineField({ name: 'mobileCatalogButtonText', title: 'Mobile Drawer Catalog Label', type: 'string', initialValue: 'Download Master Catalogue (PDF)' }),
        defineField({
          name: 'navItems',
          title: 'Navigation Menu Items (Leave empty for default menu)',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              defineField({ name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true }),
              defineField({ name: 'label', title: 'Menu Label', type: 'string' }),
              defineField({ name: 'path', title: 'Route Path / URL', type: 'string' }),
              defineField({ name: 'sortOrder', title: 'Order', type: 'number', initialValue: 0 }),
              defineField({ name: 'dropdownEyebrow', title: 'Dropdown Header Eyebrow (if dropdown)', type: 'string' }),
              defineField({ name: 'dropdownViewAllText', title: 'Dropdown View-All Link Label', type: 'string' }),
              defineField({ name: 'dropdownViewAllPath', title: 'Dropdown View-All Path', type: 'string' }),
              defineField({
                name: 'dropdownItems',
                title: 'Dropdown Sub-Links',
                type: 'array',
                of: [{
                  type: 'object',
                  fields: [
                    defineField({ name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true }),
                    defineField({ name: 'label', title: 'Item Label', type: 'string' }),
                    defineField({ name: 'path', title: 'Route Path', type: 'string' }),
                    defineField({ name: 'desc', title: 'Short Description', type: 'string' }),
                    defineField({ name: 'icon', title: 'Lucide Icon Name', type: 'string', initialValue: 'Video' }),
                    defineField({ name: 'sortOrder', title: 'Order', type: 'number', initialValue: 0 })
                  ]
                }]
              })
            ]
          }]
        })
      ]
    }),
    defineField({
      name: 'footerSettings',
      title: 'Footer Content, Links & Social Profiles',
      type: 'object',
      group: 'footer',
      options: { collapsible: true, collapsed: false },
      fields: [
        defineField({ name: 'summaryText', title: 'Footer Company Description', type: 'text', rows: 3 }),
        defineField({
          name: 'accreditationBadges',
          title: 'Footer Compliance Badges',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              defineField({ name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true }),
              defineField({ name: 'label', title: 'Badge Label', type: 'string' })
            ]
          }]
        }),
        defineField({
          name: 'columns',
          title: 'Footer Link Columns (Leave empty for default links)',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              defineField({ name: 'enabled', title: 'Show Column', type: 'boolean', initialValue: true }),
              defineField({ name: 'title', title: 'Column Heading', type: 'string' }),
              defineField({
                name: 'links',
                title: 'Column Links',
                type: 'array',
                of: [{
                  type: 'object',
                  fields: [
                    defineField({ name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true }),
                    defineField({ name: 'label', title: 'Link Label', type: 'string' }),
                    defineField({ name: 'path', title: 'Route Path / URL', type: 'string' }),
                    defineField({ name: 'isOrderAction', title: 'Open Quotation Modal Instead of Link', type: 'boolean', initialValue: false })
                  ]
                }]
              })
            ]
          }]
        }),
        defineField({ name: 'supportColumnTitle', title: 'Contact Column Heading', type: 'string', initialValue: 'Corporate & Support' }),
        defineField({
          name: 'socialLinks',
          title: 'Social Media & Messaging Links',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              defineField({ name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true }),
              defineField({ name: 'platform', title: 'Platform (e.g. YouTube, LinkedIn, WhatsApp)', type: 'string' }),
              defineField({ name: 'label', title: 'Display Label', type: 'string' }),
              defineField({ name: 'url', title: 'Profile URL', type: 'url' }),
              defineField({ name: 'icon', title: 'Lucide Icon Name (Globe, Share2, MessageCircle, Video)', type: 'string', initialValue: 'Globe' })
            ]
          }]
        }),
        defineField({
          name: 'legalLinks',
          title: 'Bottom Bar Legal / Utility Links',
          type: 'array',
          of: [{
            type: 'object',
            fields: [
              defineField({ name: 'enabled', title: 'Visible', type: 'boolean', initialValue: true }),
              defineField({ name: 'label', title: 'Link Label', type: 'string' }),
              defineField({ name: 'path', title: 'Route Path / URL', type: 'string' })
            ]
          }]
        }),
        defineField({ name: 'copyrightText', title: 'Custom Copyright Line (Optional)', type: 'string' })
      ]
    }),
    defineField({
      name: 'orderModalSettings',
      title: 'Fleet Quotation Modal Labels',
      type: 'object',
      group: 'modals',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'title', title: 'Modal Title', type: 'string', initialValue: 'Request Commercial Fleet Quotation' }),
        defineField({ name: 'subtitle', title: 'Modal Subtitle', type: 'string', initialValue: 'Official factory-direct quotation & installation assessment.' }),
        defineField({ name: 'submitButtonText', title: 'Submit Button Text', type: 'string', initialValue: 'Submit Official Request' }),
        defineField({ name: 'successTitle', title: 'Confirmation Title', type: 'string', initialValue: 'Quotation Request Submitted' }),
        defineField({ name: 'successMessage', title: 'Confirmation Message', type: 'text', rows: 2 }),
        defineField({ name: 'quantityOptions', title: 'Quantity Dropdown Options', type: 'array', of: [{ type: 'string' }] }),
        defineField({ name: 'vehicleTypes', title: 'Vehicle Type Dropdown Options', type: 'array', of: [{ type: 'string' }] })
      ]
    }),
    defineField({
      name: 'utilityLabels',
      title: 'Search, Empty States & 404 Page Copy',
      type: 'object',
      group: 'modals',
      options: { collapsible: true, collapsed: true },
      fields: [
        defineField({ name: 'searchProductsPlaceholder', title: 'Products Search Placeholder', type: 'string', initialValue: 'Search products by name, model, or feature...' }),
        defineField({ name: 'noProductsText', title: 'Empty Catalogue Message', type: 'string', initialValue: 'No products are currently published.' }),
        defineField({ name: 'noSearchResultsText', title: 'No Search Match Message', type: 'string', initialValue: 'No products match your search criteria.' }),
        defineField({ name: 'notFoundTitle', title: '404 Page Heading', type: 'string', initialValue: 'Page Not Found' }),
        defineField({ name: 'notFoundDescription', title: '404 Page Description', type: 'text', rows: 2 })
      ]
    }),
    defineField({
      name: 'seoDefaults',
      title: 'Default SEO Metadata',
      type: 'object',
      group: 'seo',
      fields: [
        defineField({ name: 'defaultTitle', title: 'Default Browser Title', type: 'string', initialValue: 'MB Automotives India | Commercial Dashcams, MDVR & AI Safety' }),
        defineField({ name: 'defaultDescription', title: 'Default Meta Description', type: 'text', rows: 3 }),
        defineField({ name: 'defaultKeywords', title: 'Default SEO Keywords', type: 'string' }),
        defineField({ name: 'canonicalBaseUrl', title: 'Canonical Site Base URL', type: 'url', initialValue: 'https://www.mbdashcam.com' }),
        defineField({ name: 'ogTitle', title: 'Default Open Graph Title', type: 'string' }),
        defineField({ name: 'ogDescription', title: 'Default Open Graph Description', type: 'text', rows: 2 }),
        defineField({
          name: 'ogImage',
          title: 'Default Social Share Image',
          type: 'image',
          options: { hotspot: true },
          fields: [defineField({ name: 'alt', title: 'Alternative Text', type: 'string' })]
        })
      ]
    })
  ],
  preview: {
    select: {
      title: 'companyName',
      subtitle: 'tagline',
      media: 'logoIcon'
    },
    prepare({ title, subtitle, media }) {
      return {
        title: title || 'Global Website Settings',
        subtitle: subtitle || 'Sitewide company contact & SEO settings',
        media
      };
    }
  }
});
