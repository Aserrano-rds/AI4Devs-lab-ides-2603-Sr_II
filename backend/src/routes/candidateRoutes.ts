import { Router, Request, Response, NextFunction } from 'express';
import { addCandidate, uploadCv } from '../controllers/candidateController';
import { uploadCv as uploadMiddleware } from '../middleware/uploadMiddleware';

const router = Router();

router.post('/', addCandidate);

router.post(
  '/:id/cv',
  (req: Request, res: Response, next: NextFunction) => {
    uploadMiddleware.single('file')(req, res, (err: any) => {
      if (err) {
        if (err.code === 'LIMIT_FILE_SIZE') {
          return res.status(400).json({ error: 'El archivo excede el tamaño máximo de 5 MB.' });
        }
        return res.status(400).json({ error: err.message });
      }
      next();
    });
  },
  uploadCv,
);

export default router;
