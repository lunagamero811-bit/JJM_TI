import { Router } from 'express';
import {
  listCategories,
  listServices,
  getService,
} from '../controllers/services.controller.js';

const router = Router();

router.get('/categories', listCategories);
router.get('/', listServices);
router.get('/:slug', getService);

export default router;

