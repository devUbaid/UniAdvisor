import { client } from '../client';
import { contactPageQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const contactApi = {
  getPage: async () => {
    try {
      return await client.fetch(contactPageQuery);
    } catch (error) {
      return handleSanityError(error, 'Contact - Get Page') || null;
    }
  },
};
