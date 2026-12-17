/* eslint-disable react-refresh/only-export-components */
/* eslint-disable @typescript-eslint/no-explicit-any */
// src/core/auth/AuthContext.tsx
import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import {
  loginApi,
  getProfileApi,
  signupApi,
  logoutApi,
} from "@/api/authService";
import { AuthRequest } from "@/api/types/authTypes";

// ------------------------------------------------------------
// 🧩 Tipagens (meio de campo com o MeResponse do backend)
// ------------------------------------------------------------
interface User {
  id: string;
  email: string;
  name: string;
  roles: string[];
  displayName?: string | null;
  bio?: string | null;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: AuthRequest) => Promise<void>;
  signup: (data: any) => Promise<void>; // Signup não está no backend, será mockado
  logout: () => void;
  can: (role: string) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Chaves do Local Storage
const TOKEN_KEY = "guideaut_access_token";
const REFRESH_KEY = "guideaut_refresh_token";

// ------------------------------------------------------------
// 🧭 Provedor de Autenticação (Modificado)
// ------------------------------------------------------------
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Efeito inicial: Tenta carregar dados do usuário se houver token
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      loadUserData();
    } else {
      setIsLoading(false);
    }
  }, []);

  // Sessão expirada (refresh falhou no interceptor do axios)
  useEffect(() => {
    const onSessionExpired = () => {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_KEY);
      setUser(null);
    };
    window.addEventListener("guideauth:session-expired", onSessionExpired);
    return () =>
      window.removeEventListener("guideauth:session-expired", onSessionExpired);
  }, []);

  // ------------------------------------------------------------
  // 🧠 Função para carregar dados do usuário (do backend Spring)
  // ------------------------------------------------------------
  const loadUserData = async () => {
    try {
      // O interceptor do Axios em 'api/client.ts' já injeta o token
      const { data } = await getProfileApi(); // Chama GET /me

      // O backend retorna MeResponse:
      // { id, name, email, roles, avatarUrl, displayName, bio }
      setUser({
        id: data.id ?? data.email,
        email: data.email,
        name: data.name ?? data.email.split("@")[0],
        roles: data.roles,
        displayName: data.displayName,
        bio: data.bio,
      });
    } catch (error) {
      console.error("❌ Erro ao carregar dados do usuário:", error);
      // Se deu erro (token expirado), força o logout
      logout();
    } finally {
      setIsLoading(false);
    }
  };

  // ------------------------------------------------------------
  // 🔑 Login (agora usa o backend Spring)
  // ------------------------------------------------------------
  const login = async (credentials: AuthRequest) => {
    const { data } = await loginApi(credentials); // Chama POST /auth/login

    // Salva os tokens recebidos do backend
    localStorage.setItem(TOKEN_KEY, data.accessToken);
    localStorage.setItem(REFRESH_KEY, data.refreshToken);

    // Carrega os dados do usuário (/me) e atualiza o estado
    await loadUserData();
  };

  const logout = async () => {
    const refreshToken = localStorage.getItem(REFRESH_KEY);

    // Limpa local primeiro; o logout no backend é fire-and-forget
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    setUser(null);

    if (refreshToken) {
      try {
        // Revoga o refresh token no backend (POST /auth/logout)
        await logoutApi({ refreshToken });
      } catch {
        // Ignora falha: a sessão local já foi encerrada
      }
    }
  };

  // ------------------------------------------------------------
  // 📝 Cadastro
  // ------------------------------------------------------------
  const signup = async (data: any) => {
    try {
      // O backend espera "nome", "email" e "password".
      // O formulário do frontend envia "name", "email" e "password".
      // Realizamos o mapeamento aqui:
      const payload = {
        nome: data.name,
        email: data.email,
        password: data.password,
      };

      await signupApi(payload);

      // Opcional: Você pode realizar o login automático aqui se desejar,
      // chamando a função login({ email: data.email, password: data.password })
    } catch (error) {
      console.error("Erro no cadastro:", error);
      throw error; // Repassa o erro para o componente exibir o Toast
    }
  };

  // ------------------------------------------------------------
  // 🛡️ Verificação de permissões
  // ------------------------------------------------------------
  const can = (role: string): boolean => {
    if (!user) return false;
    // O JWT já carrega as roles (claim "roles") — ex.: ["ADMIN"]
    return user.roles.includes(role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        logout,
        can,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// ------------------------------------------------------------
// ⚙️ Hook de uso do contexto (sem alteração)
// ------------------------------------------------------------
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  return ctx;
};
