import { Button } from "@/components/ui/button";
import { Download, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/core/i18n/I18nContext";
import { toast } from "sonner";
import { PersonaService } from "../services/persona.service";

interface Props {
  id: string;
  filename: string;
  className?: string;
}

/**
 * Exportação server-side (GET /persona/{id}/pdf): gera um PDF de texto real
 * — selecionável, pesquisável e acessível a leitores de tela — substituindo o
 * screenshot raster do html2pdf usado nas páginas salvas.
 */
const ExportPersonaPdfButton = ({ id, filename, className }: Props) => {
  const { t, language } = useI18n();
  const [pending, setPending] = useState(false);

  const download = async () => {
    setPending(true);
    try {
      const blob = await PersonaService.exportPdf(id, language);

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${filename}_${Date.now()}.pdf`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    } catch {
      toast.error(t("persona.pdfError"));
    } finally {
      setPending(false);
    }
  };

  return (
    <Button
      variant="outline"
      onClick={download}
      disabled={pending}
      type="button"
      className={className}
    >
      {pending ? (
        <LoaderCircle className="w-4 h-4 animate-spin" />
      ) : (
        <Download className="w-4 h-4" />
      )}
      {t("persona.exportPdf")}
    </Button>
  );
};

export default ExportPersonaPdfButton;
