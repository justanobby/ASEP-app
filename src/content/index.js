import { mockItems } from './mockData';
import { adaptMockItem } from './adapters/mockAdapter';

// The rest of the app calls this and never knows where content came from.
// Later: also fetch from YouTube, adapt it, and merge the lists here.
export function getAllContent() {
  return mockItems.map(adaptMockItem);
}