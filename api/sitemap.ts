import type { ApiRequest, ApiResponse } from '../server/handlers';
import { handleSitemap } from '../server/handlers';

export default function handler(req: ApiRequest, res: ApiResponse) {
  return handleSitemap(req, res);
}
