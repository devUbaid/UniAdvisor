import { client } from '../client';
import { ctaSectionQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const ctaApi = {
  getData: async () => {
    try {
      return await client.fetch(ctaSectionQuery);
    } catch (error) {
      return handleSanityError(error, 'CTA - Get Data') || null;
    }
  },
};
