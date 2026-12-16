import { Button } from "@/components/ui/button";
import { useFormContext } from "react-hook-form";
import { useI18n } from "@/core/i18n/I18nContext";

const SubmitButton = () => {
  const { t } = useI18n();
  const { formState } = useFormContext();

  // Estado pending desabilita o botão e impede duplo submit (issue #45)
  return (
    <Button type="submit" disabled={formState.isSubmitting}>
      {formState.isSubmitting ? t("persona.confirming") : t("common.confirm")}
    </Button>
  );
};

export default SubmitButton;
