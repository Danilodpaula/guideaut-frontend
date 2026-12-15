// Index.tsx
// Página inicial (Dashboard) do GuideAut – Módulo Base & Administração
// Exibe boas-vindas, métricas resumidas e descrição geral do projeto.

import { useI18n } from "@/core/i18n/I18nContext";
import { useAuth } from "@/core/auth/AuthContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, Shield, FolderTree, Activity } from "lucide-react";

/**
 * 🏠 Componente principal da página inicial (Index)
 * Mostra resumo do sistema, métricas básicas e uma introdução ao GuideAut.
 */
const Index = () => {
  const { t } = useI18n();
  const { user, isAuthenticated } = useAuth();

  // Métricas exibidas no painel (dados simulados)
  const stats = [
    { title: t("nav.users"), value: "248", icon: Users, change: "+12%" },
    { title: t("nav.roles"), value: "4", icon: Shield, change: "0%" },
    {
      title: t("nav.categories"),
      value: "32",
      icon: FolderTree,
      change: "+5%",
    },
    { title: t("nav.audit"), value: "1,429", icon: Activity, change: "+18%" },
  ];

  return (
    <div className="flex-1 w-full min-w-0 mx-auto max-w-[96rem] 3xl:max-w-[110rem] 4xl:max-w-[140rem] space-y-4 p-4 sm:space-y-6 sm:p-6 lg:p-8">
      {/* Cabeçalho e mensagem de boas-vindas */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">
          {t("nav.home")}
        </h1>
        <p className="text-muted-foreground mt-2">
          {isAuthenticated
            ? `${t("home.welcomeBack")}, ${user?.name}`
            : t("home.welcomeGuest")}
        </p>
      </div>

      {/* Mensagem para visitantes */}
      {!isAuthenticated && (
        <Card className="bg-gradient-to-r from-primary/10 to-accent/10 border-primary/20">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-2">
              {t("home.exploreTitle")}
            </h2>
            <p className="text-muted-foreground mb-4">
              {t("home.exploreDescription")}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Seção sobre o GuideAut */}
      <Card>
        <CardHeader>
          <CardTitle>{t("home.aboutTitle")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-muted-foreground leading-relaxed">
            {t("home.aboutDescriptionBefore")} <strong>ProAut</strong>
            {t("home.aboutDescriptionAfter")}
          </p>

          {/* Blocos de recursos e funcionalidades */}
          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3 3xl:grid-cols-4">
            <div className="space-y-2">
              <h3 className="font-semibold">
                {t("home.accessibilityFeaturesTitle")}
              </h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>{t("home.accessibilityFeature1")}</li>
                <li>{t("home.accessibilityFeature2")}</li>
                <li>{t("home.accessibilityFeature3")}</li>
                <li>{t("home.accessibilityFeature4")}</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">{t("home.featuresTitle")}</h3>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>{t("home.feature1")}</li>
                <li>{t("home.feature2")}</li>
                <li>{t("home.feature3")}</li>
                <li>{t("home.feature4")}</li>
                <li>{t("home.feature5")}</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Index;
