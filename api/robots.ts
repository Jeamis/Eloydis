import type { ApiRequest, ApiResponse } from '../server/handlers';
import { handleRobots } from '../server/handlers';

export default function handler(req: ApiRequest, res: ApiResponse) {
  return handleRobots(req, res);
}
