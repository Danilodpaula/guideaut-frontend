// App.tsx — Estrutura principal do GuideAut Frontend
// ---------------------------------------------------------------------------
// Este arquivo define o layout, provedores globais e rotas principais do app.
// Inclui provedores de tema, idioma, autenticação e gerenciamento de queries.
// ---------------------------------------------------------------------------

import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// P-15: code splitting por rota — cada página vira um chunk lazy
import { Suspense, lazy } from "react";
import { SidebarProvider } from "@/components/ui/sidebar";
import { I18nProvider } from "@/core/i18n/I18nContext";
import { ThemeProvider } from "@/core/theme/ThemeContext";
import { AuthProvider } from "@/core/auth/AuthContext";
import { AuthGuard } from "@/components/guards/AuthGuard";
import { Header } from "@/components/layout/Header";
import { AppSidebar } from "@/components/layout/AppSidebar";

// Páginas principais
const Index = lazy(() => import("./modules/Adm+Base/pages/Index"));
const Login = lazy(() => import("./modules/Adm+Base/pages/Login"));
const Signup = lazy(() => import("./modules/Adm+Base/pages/Signup"));
const Forbidden = lazy(() => import("./modules/Adm+Base/pages/Forbidden"));
const Help = lazy(() => import("./modules/Tutorial/Help"));
const Search = lazy(() => import("./modules/Adm+Base/pages/Search"));
const ProAutProcess = lazy(
  () => import("./modules/Tutorial/pages/ProAutProcess"),
);
const ImersionPhase = lazy(
  () => import("./modules/Tutorial/pages/ImersionPhase"),
);
const AnalysisPhase = lazy(
  () => import("./modules/Tutorial/pages/AnalysisPhase"),
);
const IdeationPhase = lazy(
  () => import("./modules/Tutorial/pages/IdeationPhase"),
);
const PrototypingPhase = lazy(
  () => import("./modules/Tutorial/pages/PrototypingPhase"),
);
const Recommendations = lazy(
  () => import("./modules/Recommendations/pages/Recommendations"),
);
const DesignPatterns = lazy(
  () => import("./modules/Artifacts/pages/DesignPatterns"),
);
const Artifacts = lazy(() => import("./modules/Artifacts/pages/Artifacts"));
const Accessibility = lazy(
  () => import("./modules/Adm+Base/pages/Accessibility"),
);
const Users = lazy(() => import("./modules/Adm+Base/pages/Users"));
const Categories = lazy(() => import("./modules/Adm+Base/pages/Categories"));
const Audit = lazy(() => import("./modules/Adm+Base/pages/Audit"));
const Profile = lazy(() => import("./modules/Adm+Base/pages/Profile"));
const NotFound = lazy(() => import("./modules/Adm+Base/pages/NotFound"));
import { Footer } from "./components/layout/Footer";
const PersonaDetails = lazy(
  () => import("./modules/Artifacts/persona/pages/PersonaDetails"),
);
const Canvas = lazy(() => import("./modules/Artifacts/pages/Canvas"));
const Script = lazy(() => import("./modules/Artifacts/pages/Script"));
const Empathy = lazy(() => import("./modules/Artifacts/pages/Empathy"));
const ScriptCreateForm = lazy(
  () => import("./modules/Artifacts/pages/ScriptCreateForm"),
);
const ScriptsMyScripts = lazy(
  () => import("./modules/Artifacts/pages/ScriptsMyScripts"),
);
const EmpathyCreateForm = lazy(
  () => import("./modules/Artifacts/pages/EmpathyCreateForm"),
);
const EmpathyEditForm = lazy(
  () => import("./modules/Artifacts/pages/EmpathyEditForm"),
);
const CreatePersona = lazy(
  () => import("./modules/Artifacts/persona/pages/CreatePersona"),
);
const EditPersona = lazy(
  () => import("./modules/Artifacts/persona/pages/EditPersona"),
);
const Developers = lazy(() => import("./modules/Adm+Base/pages/Developers"));
const Reports = lazy(() => import("./modules/Adm+Base/pages/Reports"));
const ForgotPassword = lazy(
  () => import("./modules/Adm+Base/pages/ForgotPassword"),
);
const EmpathyDesignPatterns = lazy(
  () => import("./modules/Artifacts/pages/EmpathyDesignPatterns"),
);

const queryClient = new QueryClient();

// ---------------------------------------------------------------------------
// Layout principal (Sidebar + Header + Conteúdo)
// Contém as rotas internas protegidas por AuthGuard.
// ---------------------------------------------------------------------------
const AppLayout = () => (
  <SidebarProvider>
    <div className="flex min-h-screen w-full">
      <AppSidebar />
      <div className="flex min-w-0 flex-1 flex-col w-full">
        <Header />
        <main className="flex-1 min-w-0 overflow-x-hidden">
          {/* P-15: fallback do Suspense — carregamento de chunks lazy */}
          <Suspense
            fallback={
              <div className="flex min-h-[40vh] items-center justify-center">
                <span
                  className="h-8 w-8 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent"
                  aria-hidden="true"
                />
              </div>
            }
          >
            <Routes>
              {/* Rotas gerais */}
              <Route index element={<Index />} />
              <Route path="proaut-process" element={<ProAutProcess />} />
              <Route path="imersion-phase" element={<ImersionPhase />} />
              <Route path="analysis-phase" element={<AnalysisPhase />} />
              <Route path="ideation-phase" element={<IdeationPhase />} />
              <Route path="prototyping-phase" element={<PrototypingPhase />} />
              <Route path="artifacts">
                <Route
                  index
                  element={<Navigate to="/artifacts/persona" replace />}
                />
                <Route path=":artifactId" element={<Artifacts />} />
              </Route>
              <Route path="recommendations" element={<Recommendations />} />
              <Route path="developers" element={<Developers />} />
              <Route path="search" element={<Search />} />
              <Route path="help" element={<Help />} />
              <Route path="me" element={<Profile />} />
              <Route
                path="settings/accessibility"
                element={<Accessibility />}
              />
              <Route path="empathy">
                <Route path="create" element={<EmpathyCreateForm />} />
                <Route path=":id">
                  <Route index element={<Empathy />} />
                  <Route path="update" element={<EmpathyEditForm />} />
                </Route>
              </Route>
              <Route path="design-patterns">
                <Route index element={<DesignPatterns />} />
                <Route path=":id" element={<EmpathyDesignPatterns />} />
              </Route>
              <Route path="persona">
                <Route path="create" element={<CreatePersona />} />
                <Route path=":id">
                  <Route index element={<PersonaDetails />} />
                  <Route path="update" element={<EditPersona />} />
                </Route>
              </Route>
              <Route path="script">
                <Route path="my-scripts" element={<ScriptsMyScripts />} />
                <Route path="create" element={<ScriptCreateForm />} />
                <Route path=":id">
                  <Route path="edit" element={<Script />} />
                </Route>
              </Route>
              <Route path="canvas">
                <Route path=":id">
                  <Route index element={<Canvas />} />
                </Route>
              </Route>
              {/* Rotas administrativas protegidas */}
              <Route
                path="admin/users"
                element={
                  <AuthGuard requiredRole="ADMIN">
                    <Users />
                  </AuthGuard>
                }
              />
              <Route
                path="admin/categories"
                element={
                  <AuthGuard requiredRole="ADMIN">
                    <Categories />
                  </AuthGuard>
                }
              />
              <Route
                path="admin/audit"
                element={
                  <AuthGuard requiredRole="ADMIN">
                    <Audit />
                  </AuthGuard>
                }
              />
              <Route
                path="admin/reports"
                element={
                  <AuthGuard requiredRole="ADMIN">
                    <Reports />
                  </AuthGuard>
                }
              />
            </Routes>
          </Suspense>
        </main>
        <Footer />
      </div>
    </div>
  </SidebarProvider>
);

// ---------------------------------------------------------------------------
// App root — registra todos os provedores globais e define as rotas públicas.
// ---------------------------------------------------------------------------
const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <I18nProvider>
        <ThemeProvider>
          <AuthProvider>
            <TooltipProvider>
              {/* Toasters de UI (feedbacks visuais) */}
              <Toaster />
              <Sonner />

              {/* Rotas públicas e layout principal */}
              {/* P-15: fallback do Suspense — carregamento de chunks lazy */}
              <Suspense
                fallback={
                  <div className="flex min-h-[40vh] items-center justify-center">
                    <span
                      className="h-8 w-8 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent"
                      aria-hidden="true"
                    />
                  </div>
                }
              >
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/forbidden" element={<Forbidden />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/*" element={<AppLayout />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </TooltipProvider>
          </AuthProvider>
        </ThemeProvider>
      </I18nProvider>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
