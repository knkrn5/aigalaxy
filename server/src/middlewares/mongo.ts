/* import { mc } from '../clients/mongodb.js';

declare global {
  namespace Express {
    interface Request {
      client: typeof mc;
    }
  }
}

export function mongodb(req, res, next) {
  req.client = mc;
  next();
}
 */
