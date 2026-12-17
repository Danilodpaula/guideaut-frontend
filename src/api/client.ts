import axios from "axios";

const ACCESS_KEY = "guideaut_access_token";
const REFRESH_KEY = "guideaut_refresh_token";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 30000, // backend hospedado (Render) pode demorar no cold start
  headers: {
    "Content-Type": "application/json",
    // PULA A TELA DE AVISO DO NGROK 👇
    "ngrok-skip-browser-warning": "true",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem(ACCESS_KEY);
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
  },
  (error) => Promise.reject(error),
);

// ------------------------------------------------------------
// 🔄 Refresh em caso de 401 (single-flight: várias requisições
// em paralelo compartilham o mesmo POST /auth/refresh)
// ------------------------------------------------------------
let refreshPromise: Promise<string | null> | null = null;

const isAuthEndpoint = (url?: string) =>
  !!url &&
  (url.includes("/auth/login") ||
    url.includes("/auth/refresh") ||
    url.includes("/auth/logout"));

async function refreshAccessToken(): Promise<string | null> {
  const refreshToken = localStorage.getItem(REFRESH_KEY);
  if (!refreshToken) return null;
  if (!refreshPromise) {
    refreshPromise = axios
      .post<{ accessToken: string; refreshToken: string }>(
        `${api.defaults.baseURL}/auth/refresh`,
        { refreshToken },
        { headers: { "Content-Type": "application/json" } },
      )
      .then(({ data }) => {
        localStorage.setItem(ACCESS_KEY, data.accessToken);
        localStorage.setItem(REFRESH_KEY, data.refreshToken);
        return data.accessToken;
      })
      .catch(() => {
        // Refresh falhou (revogado/expirado): encerra a sessão
        localStorage.removeItem(ACCESS_KEY);
        localStorage.removeItem(REFRESH_KEY);
        window.dispatchEvent(new Event("guideauth:session-expired"));
        return null;
      })
      .finally(() => {
        refreshPromise = null;
      });
  }
  return refreshPromise;
}

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const original = error.config;
    const status = error.response?.status;

    // Sem resposta, sem config ou já tentado: repassa o erro
    if (!original || status !== 401 || original._retried) {
      console.error("Erro na API:", error.response?.data || error.message);
      return Promise.reject(error);
    }

    // Nunca refresh em cima das próprias rotas de autenticação
    if (isAuthEndpoint(original.url)) return Promise.reject(error);

    original._retried = true;
    const token = await refreshAccessToken();
    if (!token) return Promise.reject(error);

    original.headers = {
      ...original.headers,
      Authorization: `Bearer ${token}`,
    };
    return api(original);
  },
);

export default api;
