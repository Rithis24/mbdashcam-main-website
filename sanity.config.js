import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './src/cms/schemas';
import { getSanityEnvConfig } from './src/cms/sanityValidation';

// Project ID and dataset are resolved via shared validation so placeholders are never treated as configured
const { projectId, dataset } = getSanityEnvConfig();

const deskStructure = (S) =>
  S.list()
    .title('MB Automotives Studio')
    .items([
      S.listItem()
        .title('Global Website Settings')
        .child(
          S.documentTypeList('siteSettings').title('Global Settings, Header, Footer & Quick Links')
        ),
      S.listItem()
        .title('Homepage Content')
        .child(
          S.documentList()
            .title('Homepage (`home`)')
            .filter('_type == "page" && slug.current in ["home", "/"]')
        ),
      S.listItem()
        .title('Inner Pages')
        .child(
          S.documentList()
            .title('Inner Pages (`/about`, `/contact`, etc.)')
            .filter('_type == "page" && !(slug.current in ["home", "/"])')
        ),
      S.divider(),
      S.documentTypeListItem('product').title('Products'),
      S.documentTypeListItem('productCategory').title('Product Categories'),
      S.documentTypeListItem('applicationCase').title('Fleet Applications'),
      S.divider(),
      S.documentTypeListItem('testimonial').title('Customer Reviews'),
      S.documentTypeListItem('channelPartner').title('Channel Partners'),
      S.documentTypeListItem('certificate').title('Certificates'),
      S.divider(),
      S.documentTypeListItem('downloadItem').title('Downloads'),
      S.documentTypeListItem('videoRecord').title('Videos'),
      S.documentTypeListItem('photoGalleryItem').title('Photo Gallery'),
      S.documentTypeListItem('corporateEvent').title('Corporate Events'),
      S.documentTypeListItem('faqItem').title('FAQs')
    ]);

export default defineConfig({
  name: 'default',
  title: 'MB Automotives India Studio',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [structureTool({ structure: deskStructure })],
  schema: {
    types: schemaTypes
  }
});
