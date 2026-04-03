import { Router } from 'express';
import { storage } from '../middlewares/multer.js';
import { AIController } from '../controllers/ai.controller.js';

const router = Router();

router.get('/models', AIController.getAllLlms);
router.get('/model/:llmName', AIController.getLlmConfig);
router.post('/askai', storage.none(), AIController.askai);

// router.post('/rt{/*path}', AIController.rt);
// router.post('/:path', AIController.upload);

// router.route('/ask').get().post().put()

router.param('path', (req, res, next, value) => {
  console.log('param middleware, path:', value);
  // console.log(ObjectId.isValid(value));
  // req.params.path = value.split('/'); // Split the path into an array
  next();
});

/* router.post('/askai{/*path}', async (req, res) => {
  const params = req.params.path?.join('/');
  // if (params) console.log(concatPaths(params.join('/')))
  console.log('Provider param:', params);
  if (!params) {
    res.status(400).json({ error: 'Path parameter is required' });
    return;
  }
  const filesList = await readdir(params);
  res.json({ [params]: filesList });
  // res.json({ message: `You called the ${JSON.stringify(params)} provider.` });
}); */

export { router as aiRouter };
