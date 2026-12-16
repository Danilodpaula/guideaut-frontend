import { useI18n } from "@/core/i18n/I18nContext";

const PersonaCreateWelcome = () => {
  const { t } = useI18n();

  // Textos migrados do dicionário central (issue #48)
  return (
    <div>
      <p>{t("persona.welcome1")}</p>
      <p className="mt-[20px]">{t("persona.welcome2")}</p>
    </div>
  );
};

export default PersonaCreateWelcome;
