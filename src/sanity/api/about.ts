import { client } from '../client';
import { aboutPageQuery, teamMembersQuery, valuesQuery } from '../queries';
import { handleSanityError } from './errorHandler';

export const aboutApi = {
  getPage: async () => {
    try {
      return await client.fetch(aboutPageQuery);
    } catch (error) {
      return handleSanityError(error, 'About - Get Page') || null;
    }
  },
  
  getTeamMembers: async () => {
    try {
      return await client.fetch(teamMembersQuery);
    } catch (error) {
      return handleSanityError(error, 'About - Get Team') || [];
    }
  },
  
  getValues: async () => {
    try {
      return await client.fetch(valuesQuery);
    } catch (error) {
      return handleSanityError(error, 'About - Get Values') || [];
    }
  },
};
