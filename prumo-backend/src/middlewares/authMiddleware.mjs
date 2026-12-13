import jwt from 'jsonwebtoken';
import { AppError } from '../utils/errors.mjs';

const extract = (req) => {
  const header = req.headers.authorization || '';
  return header.startsWith('Bearer ') ? header.slice(7) : null;
};

export function authMiddleware(req, res, next) {
  const token = extract(req);
  if (!token) return next(new AppError(401, 'TOKEN_AUSENTE', 'Autenticação necessária.'));
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: Number(payload.sub) };
    return next();
  } catch {
    return next(new AppError(401, 'TOKEN_INVALIDO', 'Token inválido ou expirado.'));
  }
}

// Rotas públicas que mostram mais dados quando o usuário está logado.
export function optionalAuth(req, res, next) {
  const token = extract(req);
  if (token) {
    try { req.user = { id: Number(jwt.verify(token, process.env.JWT_SECRET).sub) }; } catch { /* ignora */ }
  }
  next();
}
