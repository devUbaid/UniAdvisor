import { client } from '../client';
import { servicesQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const servicesApi = {
  getAll: async () => {
    try {
      return await client.fetch(servicesQuery);
    } catch (error) {
      return handleSanityError(error, 'Services - Get All') || [];
    }
  },
};
