import { client } from '../client';
import { testimonialsQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const testimonialsApi = {
  getAll: async () => {
    try {
      return await client.fetch(testimonialsQuery);
    } catch (error) {
      return handleSanityError(error, 'Testimonials - Get All') || [];
    }
  },
};
