import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { findUserByEmail, findUserById, updateLastLogin } from '../models/users.model.js';
import { sendSuccess, sendError } from '../utils/response.js';

const loginSchema = z.object({
  email: z.string().email('Correo electrónico no válido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
});

/**
 * Inicia sesión para administradores y personal autorizado
 */
export async function login(req, res) {
  try {
    const parseResult = loginSchema.safeParse(req.body);
    if (!parseResult.success) {
      return sendError(
        res,
        'VALIDATION_ERROR',
        'Datos de acceso inválidos',
        parseResult.error.errors,
        422
      );
    }

    const { email, password } = parseResult.data;
    const user = await findUserByEmail(email);

    if (!user) {
      return sendError(res, 'INVALID_CREDENTIALS', 'Credenciales incorrectas', null, 401);
    }

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return sendError(res, 'INVALID_CREDENTIALS', 'Credenciales incorrectas', null, 401);
    }

    // Actualizar fecha de último login
    await updateLastLogin(user.id);

    // Generar JWT
    const secret = process.env.JWT_SECRET || 'jjm_secret_key';
    const expiresIn = process.env.JWT_EXPIRES_IN || '8h';
    const token = jwt.sign(
      {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role_name,
      },
      secret,
      { expiresIn }
    );

    // Configurar cookie httpOnly
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 8 * 60 * 60 * 1000, // 8 horas
    });

    return sendSuccess(res, {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role_name,
      },
    }, 'Inicio de sesión exitoso');
  } catch (error) {
    console.error('Error en login:', error);
    return sendError(res, 'SERVER_ERROR', 'Error interno al procesar el inicio de sesión', null, 500);
  }
}

/**
 * Cierra la sesión activa
 */
export async function logout(req, res) {
  res.clearCookie('token');
  return sendSuccess(res, null, 'Sesión cerrada correctamente');
}

/**
 * Devuelve el perfil del usuario autenticado
 */
export async function me(req, res) {
  try {
    const user = await findUserById(req.user.id);
    if (!user) {
      return sendError(res, 'NOT_FOUND', 'Usuario no encontrado', null, 404);
    }

    return sendSuccess(res, {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role_name,
      lastLoginAt: user.last_login_at,
    });
  } catch (error) {
    console.error('Error en me:', error);
    return sendError(res, 'SERVER_ERROR', 'Error al consultar perfil de usuario', null, 500);
  }
}

