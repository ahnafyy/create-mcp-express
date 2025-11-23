/**
 * Resources Export
 * Central export for all resources
 */

export * from './greeting/greeting.resources.js';
export * from './test/test.resources.js';

import { greetingResources } from './greeting/greeting.resources.js';
import { testResources } from './test/test.resources.js';

export const allResources = [...testResources, ...greetingResources];
