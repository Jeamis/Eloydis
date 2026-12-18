import type { ApiRequest, ApiResponse } from '../server/handlers';
import { handleContact } from '../server/handlers';

export default function handler(req: ApiRequest, res: ApiResponse) {
  return handleContact(req, res);
}
