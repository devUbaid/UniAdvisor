import { client } from '../client';
import { resourceItemsQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const resourcesApi = {
  getAll: async () => {
    try {
      return await client.fetch(resourceItemsQuery);
    } catch (error) {
      return handleSanityError(error, 'Resources - Get All') || [];
    }
  },
};
