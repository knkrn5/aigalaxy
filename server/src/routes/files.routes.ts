import { Router } from 'express';
import { storage } from '../middlewares/multer.js';
import { FilesController } from '../controllers/files.controller.js';

const router = Router();

// router.post('/rt{/*path}', AIController.rt);
router.post('/upload', storage.array('file'), FilesController.upload);
router.get('/:fileName', FilesController.getFiles);

router.get('/down', (req, res) => {
  res.download('./public/test.png', (err) => {
    if (err) {
      console.error('Error sending file:', err);
      res.status(500).json({ error: 'Failed to download file' });
    }
  });
});

export { router as filesRouter };
