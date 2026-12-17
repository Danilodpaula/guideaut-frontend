import { useEffect, useRef } from "react";
import { toast } from "sonner";
import useDefault from "../../hooks/useDefault";

// P-13: rascunho do wizard de criação (por aba/sessão)
const PERSONA_CREATE_DRAFT_KEY = "guideaut:persona-create-draft";

interface Props {
  watch: (callback: (values: Record<string, unknown>) => void) => {
    unsubscribe: () => void;
  };
  reset: (values?: unknown) => void;
}

const useDraftPersistence = ({ watch, reset }: Props) => {
  const { exibirTexto } = useDefault();
  const hydratedRef = useRef(false);

  // P-13: hidrata o rascunho salvo uma única vez, no mount
  useEffect(() => {
    if (hydratedRef.current) return;
    hydratedRef.current = true;
    const raw = sessionStorage.getItem(PERSONA_CREATE_DRAFT_KEY);
    if (!raw) return;
    try {
      const draft = JSON.parse(raw);
      if (draft && typeof draft === "object") {
        reset(draft);
        toast.info(
          exibirTexto(
            "Rascunho da última sessão restaurado!",
            "Draft from your last session restored!",
          ),
          {
            action: {
              label: exibirTexto("Descartar", "Discard"),
              onClick: () => {
                sessionStorage.removeItem(PERSONA_CREATE_DRAFT_KEY);
                reset();
              },
            },
          },
        );
      }
    } catch {
      sessionStorage.removeItem(PERSONA_CREATE_DRAFT_KEY);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // P-13: persiste o formulário com debounce em sessionStorage
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const subscription = watch((values) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        sessionStorage.setItem(
          PERSONA_CREATE_DRAFT_KEY,
          JSON.stringify(values),
        );
      }, 400);
    });
    return () => {
      clearTimeout(timer);
      subscription.unsubscribe?.();
    };
  }, [watch]);

  const clearDraft = () => {
    sessionStorage.removeItem(PERSONA_CREATE_DRAFT_KEY);
  };

  return { clearDraft };
};

export default useDraftPersistence;
