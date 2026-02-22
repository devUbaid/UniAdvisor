import { client } from '../client';
import { faqsQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const faqsApi = {
  getAll: async () => {
    try {
      return await client.fetch(faqsQuery);
    } catch (error) {
      return handleSanityError(error, 'FAQs - Get All') || [];
    }
  },
};
