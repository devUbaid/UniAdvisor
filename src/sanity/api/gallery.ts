import { client } from '../client';
import { galleryItemsQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const galleryApi = {
  getAll: async () => {
    try {
      return await client.fetch(galleryItemsQuery);
    } catch (error) {
      return handleSanityError(error, 'Gallery - Get All') || [];
    }
  },
};
