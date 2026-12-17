import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import useDefault from "../hooks/useDefault";
import { Trash2 } from "lucide-react";

type Props = {
  onClick: () => void;
  /** Iter. 2: classe alternativa do trigger (ex.: h-7 na versão compacta dos passos da Rotina) */
  buttonClassName?: string;
};

const RemoveOptionAlertDialog = ({
  onClick,
  buttonClassName = "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border text-destructive hover:bg-accent",
}: Props) => {
  const { exibirTexto } = useDefault();

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        {/* P-19/P-21 (iter. 2): botão de remoção com nome acessível e tamanho padrão */}
        <button
          type="button"
          aria-label={exibirTexto("Remover", "Remove")}
          className={buttonClassName}
        >
          <Trash2 className="h-4 w-4" aria-hidden="true" />
        </button>
      </AlertDialogTrigger>
      <AlertDialogPortal>
        <AlertDialogOverlay></AlertDialogOverlay>
        <AlertDialogContent>
          <AlertDialogTitle>
            {exibirTexto("Remover essa opção?", "Remove this option?")}
          </AlertDialogTitle>
          <AlertDialogDescription></AlertDialogDescription>
          <AlertDialogCancel asChild>
            <button>{exibirTexto("Cancelar", "Cancel")}</button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <button onClick={onClick}>
              {exibirTexto("Remover", "Remove")}
            </button>
          </AlertDialogAction>
        </AlertDialogContent>
      </AlertDialogPortal>
    </AlertDialog>
  );
};

export default RemoveOptionAlertDialog;
