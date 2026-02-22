import { client } from '../client';
import { heroSlidesQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const heroApi = {
  getSlides: async () => {
    try {
      return await client.fetch(heroSlidesQuery);
    } catch (error) {
      return handleSanityError(error, 'Hero - Get Slides') || [];
    }
  },
};
