/**
 * Respuesta JSON estandarizada para toda la API REST de JJM
 */

export function sendSuccess(res, data = null, meta = null, statusCode = 200) {
  let finalStatus = statusCode;
  let finalMeta = meta;

  // Si el 3er argumento es un número (ej. sendSuccess(res, data, 201)), usarlo como statusCode
  if (typeof meta === 'number') {
    finalStatus = meta;
    finalMeta = null;
  }

  const payload = {
    ok: true,
    data,
  };

  if (finalMeta) {
    payload.meta = finalMeta;
  }

  return res.status(finalStatus).json(payload);
}

export function sendError(res, code = 'INTERNAL_ERROR', message = 'Ocurrió un error en el servidor', details = null, statusCode = 500) {
  const payload = {
    ok: false,
    error: {
      code,
      message,
    },
  };

  if (details) {
    payload.error.details = details;
  }

  return res.status(statusCode).json(payload);
}
