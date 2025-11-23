/**
 * Test Resources
 * Testing resources using functional patterns
 */

import { Resource } from '../../types/index.js';
import { MIME_TYPES, URI_SCHEMES } from '../../constants/index.js';
import { logger } from '../../utils/logger.js';

// Static Test Resource
const staticTestHandler = async (uri: URL) => {
  logger.debug('Fetching static test resource', { uri: uri.href });
  
  return {
    contents: [{
      uri: uri.href,
      mimeType: MIME_TYPES.TEXT_PLAIN,
      text: 'This is a static test resource!',
    }],
  };
};

export const staticTestResource: Resource = {
  name: 'static-test',
  uri: `${URI_SCHEMES.TEST}static`,
  definition: {
    title: 'Static Test Resource',
    description: 'A simple static resource for testing',
    mimeType: MIME_TYPES.TEXT_PLAIN,
  },
  handler: staticTestHandler,
  isTemplate: false,
};

export const testResources = [staticTestResource];
