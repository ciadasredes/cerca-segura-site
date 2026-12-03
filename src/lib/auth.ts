export const COOKIE_NAME_EXPORT = "clinify_session";

export interface SessionUser {
  id: string;
  email?: string;
  role?: string;
}

export async function validateSession(
  _tokenOrRequest?: string | Request | null
): Promise<SessionUser | null> {
  return null;
}

export async function getSession(
  request?: Request
): Promise<SessionUser | null> {
  return validateSession(request);
}

export async function isAuthenticated(request?: Request): Promise<boolean> {
  const session = await validateSession(request);
  return Boolean(session);
}

export function verifyToken(
  _token?: string | null
): SessionUser | null {
  return null;
}

export default {
  COOKIE_NAME_EXPORT,
  validateSession,
  getSession,
  isAuthenticated,
  verifyToken,
};