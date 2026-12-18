import type { ApiRequest, ApiResponse } from '../server/handlers';
import { handleHealth } from '../server/handlers';

export default function handler(req: ApiRequest, res: ApiResponse) {
  return handleHealth(req, res);
}
