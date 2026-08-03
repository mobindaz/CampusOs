export function decodeJwt(token: string): Record<string, unknown> {
  try {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload);
  } catch (error) {
    return {};
  }
}

export function getTokenExpiry(token: string): Date | null {
  const decoded = decodeJwt(token);
  if (decoded.exp && typeof decoded.exp === 'number') {
    return new Date(decoded.exp * 1000);
  }
  return null;
}

export function isTokenExpired(token: string): boolean {
  const expiry = getTokenExpiry(token);
  if (!expiry) return true;
  return new Date() > expiry;
}

export function getUserIdFromToken(token: string): string | null {
  const decoded = decodeJwt(token);
  return (decoded.sub as string) || null;
}

export function getRoleFromToken(token: string): string | null {
  const decoded = decodeJwt(token);
  return (decoded.role as string) || null;
}

export function getPermissionsFromToken(token: string): string[] {
  const decoded = decodeJwt(token);
  return Array.isArray(decoded.permissions) ? decoded.permissions : [];
}
