import { Router } from 'express';
import { listPosts, getPost, listSocial } from '../controllers/posts.controller.js';

const router = Router();

router.get('/posts', listPosts);
router.get('/posts/:slug', getPost);
router.get('/social', listSocial);

export default router;

