import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { schemaTypes } from './src/cms/schemas';
import { getSanityEnvConfig } from './src/cms/sanityValidation';

// Project ID and dataset are resolved via shared validation so placeholders are never treated as configured
const { projectId, dataset } = getSanityEnvConfig();

export default defineConfig({
  name: 'default',
  title: 'MB Automotives India Studio',
  projectId,
  dataset,
  basePath: '/studio',
  plugins: [structureTool()],
  schema: {
    types: schemaTypes
  }
});
