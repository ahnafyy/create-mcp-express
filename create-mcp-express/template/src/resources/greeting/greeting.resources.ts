/**
 * Greeting Resources
 * Dynamic greeting resources using functional patterns
 */

import { ResourceTemplate } from '@modelcontextprotocol/sdk/server/mcp.js';
import { Resource } from '../../types/index.js';
import { MIME_TYPES, URI_SCHEMES } from '../../constants/index.js';
import { logger } from '../../utils/logger.js';

// Greeting Resource Handler
const greetingHandler = async (uri: URL, variables?: any) => {
  const name = variables?.name || 'World';
  logger.debug('Generating greeting', { name, uri: uri.href });
  
  return {
    contents: [{
      uri: uri.href,
      mimeType: MIME_TYPES.TEXT_PLAIN,
      text: `Hello, ${name}!`,
    }],
  };
};

export const greetingResource: Resource = {
  name: 'greeting',
  uri: new ResourceTemplate(`${URI_SCHEMES.GREETING}{name}`, {
    list: () => Promise.resolve({
      resources: [
        {
          uri: `${URI_SCHEMES.GREETING}World`,
          name: 'greeting',
          title: 'Greeting Resource',
          description: 'Dynamic greeting generator that personalizes greetings by name',
        }
      ]
    })
  }),
  definition: {
    title: 'Greeting Resource',
    description: 'Dynamic greeting generator that personalizes greetings by name',
  },
  handler: greetingHandler,
  isTemplate: true,
};

export const greetingResources = [greetingResource];
