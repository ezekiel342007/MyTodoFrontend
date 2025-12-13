const ACCESS_KEY = "accessToken";
const REFRESH_KEY = "refreshToken";

export type AuthToken = {
  access: string;
  refresh: string;
};

export function setAuthTokens(tokens: AuthToken) {
  if (typeof window !== undefined) {
    localStorage.setItem(ACCESS_KEY, tokens.access);
    localStorage.setItem(REFRESH_KEY, tokens.refresh);
  }
}

export function getAuthTokens(): AuthToken | null {
  if (typeof window !== undefined) {
    const access = localStorage.getItem(ACCESS_KEY)
    const refresh = localStorage.getItem(REFRESH_KEY)

    if (!access || !refresh) {
      return null
    }
    return {
      access, refresh
    }
  }
  return null
}
