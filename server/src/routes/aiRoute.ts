import { Router } from 'express';
import { storage } from '../middlewares/multer.js';
import { AIController } from '../controllers/aiController.js';
import { checkUsage } from '../middlewares/usageMiddleware.js';

const router = Router();

router.get('/models', AIController.getAllLlms);
router.get('/model/:llmName', AIController.getLlmConfig);
router.post('/askai', storage.none(), await checkUsage("free"), AIController.askai);

// router.post('/rt{/*path}', AIController.rt);
// router.post('/:path', AIController.upload);

// router.route('/ask').get().post().put()


export { router as aiRouter };
