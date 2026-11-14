import { getPosts, getPostBySlug, getSocialPosts } from '../models/posts.model.js';
import { sendSuccess, sendError } from '../utils/response.js';

export async function listPosts(req, res) {
  try {
    const limit = req.query.limit || 10;
    const posts = await getPosts(limit);
    return sendSuccess(res, posts);
  } catch (error) {
    console.error('Error al listar publicaciones:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al obtener publicaciones', null, 500);
  }
}

export async function getPost(req, res) {
  try {
    const { slug } = req.params;
    const post = await getPostBySlug(slug);
    if (!post) {
      return sendError(res, 'NOT_FOUND', 'Publicación no encontrada', null, 404);
    }
    return sendSuccess(res, post);
  } catch (error) {
    console.error('Error al obtener publicación:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al consultar publicación', null, 500);
  }
}

export async function listSocial(req, res) {
  try {
    const limit = req.query.limit || 12;
    const social = await getSocialPosts(limit);
    return sendSuccess(res, social);
  } catch (error) {
    console.error('Error al listar posts sociales:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al consultar redes sociales', null, 500);
  }
}

