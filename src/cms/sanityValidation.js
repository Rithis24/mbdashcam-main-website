const PLACEHOLDER_PROJECT_IDS = new Set([
  'your_project_id_here',
  'your_sanity_project_id',
  'mb-automotives-india'
]);

/**
 * Returns true only when `projectId` is a non-empty Sanity Project ID
 * and not one of the known placeholder values.
 */
export function isValidSanityProjectId(projectId) {
  if (typeof projectId !== 'string') return false;
  const trimmed = projectId.trim();
  if (!trimmed) return false;
  if (PLACEHOLDER_PROJECT_IDS.has(trimmed.toLowerCase())) return false;
  return /^[a-z0-9-]+$/.test(trimmed);
}

/**
 * Resolves and validates Sanity environment configuration consistently
 * for both Sanity Studio and the frontend Sanity client.
 */
export function getSanityEnvConfig(env) {
  const hasExplicitEnv = env !== undefined;
  const rawProjectId = hasExplicitEnv
    ? env?.VITE_SANITY_PROJECT_ID
    : typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_SANITY_PROJECT_ID
      : '';
  const rawDataset = hasExplicitEnv
    ? env?.VITE_SANITY_DATASET
    : typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_SANITY_DATASET
      : '';
  const rawApiVersion = hasExplicitEnv
    ? env?.VITE_SANITY_API_VERSION
    : typeof import.meta !== 'undefined' && import.meta.env
      ? import.meta.env.VITE_SANITY_API_VERSION
      : '';

  const projectId = typeof rawProjectId === 'string' ? rawProjectId.trim() : '';
  const isConfigured = isValidSanityProjectId(projectId);

  return {
    projectId: isConfigured ? projectId : '',
    dataset:
      (typeof rawDataset === 'string' && rawDataset.trim()) ||
      'production',
    apiVersion:
      (typeof rawApiVersion === 'string' && rawApiVersion.trim()) ||
      '2024-03-01',
    isConfigured
  };
}
