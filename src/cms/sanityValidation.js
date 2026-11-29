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
export function getSanityEnvConfig(env = typeof import.meta !== 'undefined' ? import.meta.env : undefined) {
  const rawProjectId =
    typeof env?.VITE_SANITY_PROJECT_ID === 'string'
      ? env.VITE_SANITY_PROJECT_ID.trim()
      : '';
  const isConfigured = isValidSanityProjectId(rawProjectId);

  return {
    projectId: isConfigured ? rawProjectId : '',
    dataset:
      (typeof env?.VITE_SANITY_DATASET === 'string' && env.VITE_SANITY_DATASET.trim()) ||
      'production',
    apiVersion:
      (typeof env?.VITE_SANITY_API_VERSION === 'string' && env.VITE_SANITY_API_VERSION.trim()) ||
      '2024-03-01',
    isConfigured
  };
}
