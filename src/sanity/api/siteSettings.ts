import { client } from '../client';
import { siteSettingsQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const siteSettingsApi = {
  get: async () => {
    try {
      return await client.fetch(siteSettingsQuery);
    } catch (error) {
      return handleSanityError(error, 'Site Settings - Get') || null;
    }
  },
};
