import type { ApiRequest, ApiResponse } from '../server/handlers';
import { handleDevis } from '../server/handlers';

export default function handler(req: ApiRequest, res: ApiResponse) {
  return handleDevis(req, res);
}
