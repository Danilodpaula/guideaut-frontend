import React from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Recomendacao } from "@/api/types/recomendacaoTypes";
import { CategoriaRecomendacaoDTO } from "@/api/types/categoriaRecomendacaoTypes";
import { Plus } from "lucide-react";
import { useI18n } from "@/core/i18n/I18nContext";

// Constante com as categorias padrão (Enum) - labels bilíngues
export const DEFAULT_CATEGORIES = [
  { value: "NAVIGATION", label: "Navegação", labelEn: "Navigation" },
  { value: "INTERACTION", label: "Interação", labelEn: "Interaction" },
  { value: "VISUAL", label: "Visual", labelEn: "Visual" },
  { value: "CONTENT", label: "Conteúdo", labelEn: "Content" },
  { value: "FEEDBACK", label: "Feedback", labelEn: "Feedback" },
  { value: "GENERAL", label: "Geral", labelEn: "General" },
];

interface FormData {
  title: string;
  description: string;
  justificativa: string;
  category: string;
  referencia: string;
}

interface RecommendationFormDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (e: React.FormEvent) => Promise<void>;
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  editingRec: Recomendacao | null;
  categories: CategoriaRecomendacaoDTO[];
}

export const RecommendationFormDialog: React.FC<
  RecommendationFormDialogProps
> = ({
  isOpen,
  onOpenChange,
  onSubmit,
  formData,
  setFormData,
  editingRec,
  categories,
}) => {
  const { language } = useI18n();
  const isPt = language === "pt-BR";

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          {isPt ? "Nova Recomendação" : "New Recommendation"}
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {editingRec
              ? isPt
                ? "Editar Recomendação"
                : "Edit Recommendation"
              : isPt
                ? "Nova Recomendação"
                : "New Recommendation"}
          </DialogTitle>
          <DialogDescription>
            {editingRec
              ? isPt
                ? "Atualize os detalhes desta recomendação."
                : "Update the details of this recommendation."
              : isPt
                ? "Compartilhe sua recomendação com a comunidade."
                : "Share your recommendation with the community."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">{isPt ? "Título" : "Title"}</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              required
              placeholder={
                isPt
                  ? "Insira um título para essa recomendação"
                  : "Enter a title for this recommendation"
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">
              {isPt ? "Descrição" : "Description"}
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows={4}
              required
              className="resize-none"
              placeholder={
                isPt
                  ? "Descreva sobre essa recomendação"
                  : "Describe this recommendation"
              }
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="justificativa">
              {isPt ? "Justificativa" : "Justification"}
            </Label>
            <Textarea
              id="justificativa"
              value={formData.justificativa}
              onChange={(e) =>
                setFormData({ ...formData, justificativa: e.target.value })
              }
              rows={3}
              required
              placeholder={
                isPt
                  ? "Por que esta recomendação é importante?"
                  : "Why is this recommendation important?"
              }
              className="resize-none"
            />
          </div>
          <div className="space-y-2">
            <Label>{isPt ? "Categoria" : "Category"}</Label>
            <Select
              value={formData.category}
              onValueChange={(value) =>
                setFormData({ ...formData, category: value })
              }
              required
            >
              <SelectTrigger>
                <SelectValue
                  placeholder={isPt ? "Selecione..." : "Select..."}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>
                    {isPt ? "Categorias Padrão" : "Default Categories"}
                  </SelectLabel>
                  {DEFAULT_CATEGORIES.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      {isPt ? cat.label : cat.labelEn}
                    </SelectItem>
                  ))}
                </SelectGroup>

                {categories.length > 0 && (
                  <SelectGroup>
                    <SelectLabel>
                      {isPt ? "Outras Categorias" : "Other Categories"}
                    </SelectLabel>
                    {categories.map(
                      (cat) =>
                        // Evita duplicidade se o nome for igual a um padrão
                        !DEFAULT_CATEGORIES.some(
                          (def) => def.value === cat.nome,
                        ) && (
                          <SelectItem key={cat.id} value={cat.nome}>
                            {cat.nome}
                          </SelectItem>
                        ),
                    )}
                  </SelectGroup>
                )}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>
              {isPt ? "Referência (opcional)" : "Reference (optional)"}
            </Label>
            <Input
              value={formData.referencia}
              onChange={(e) =>
                setFormData({ ...formData, referencia: e.target.value })
              }
              placeholder={
                isPt
                  ? "Ex: Artigo científico, especialista..."
                  : "E.g.: Scientific article, specialist..."
              }
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {isPt ? "Cancelar" : "Cancel"}
            </Button>
            <Button type="submit">
              {editingRec
                ? isPt
                  ? "Salvar Alterações"
                  : "Save Changes"
                : isPt
                  ? "Publicar"
                  : "Publish"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
