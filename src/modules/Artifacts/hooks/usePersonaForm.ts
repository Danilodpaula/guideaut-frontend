import { useEffect, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { FormBase } from "../types/form-base";
import { createPersonaSchema } from "../schemas/persona-schema";
import useDefault from "./useDefault";
import usePersonaApi from "./usePersonaApi";

interface Inputs extends FormBase {
  language: string;
  supportLevel: string;
  model: string;
  stressfulActivities: string[];
  calmingActivities: string[];
  stereotypes: string[];
  softwareAspects: string[];
  socialAspects: string[];
  about: string;
}

interface Props {
  id?: string;
}

const defaultValues: Inputs = {
  name: "",
  age: 0,
  gender: "prefer-not-to-say",
  language: "nonverbal",
  supportLevel: "3",
  model: "",
  stressfulActivities: [],
  calmingActivities: [],
  stereotypes: [],
  softwareAspects: [],
  socialAspects: [],
  about: "",
  interaction: [],
  cognition: [],
  communication: [],
  behavior: [],
};

// Rascunho do wizard de criação: sobrevive a refresh/navegação acidental (issue #47)
export const PERSONA_DRAFT_KEY = "guideaut:persona-draft";

const loadDraft = (): Partial<Inputs> | undefined => {
  try {
    const raw = localStorage.getItem(PERSONA_DRAFT_KEY);
    return raw ? (JSON.parse(raw) as Partial<Inputs>) : undefined;
  } catch {
    return undefined;
  }
};

const usePersonaForm = ({ id }: Props) => {
  const [errors, setErrors] = useState<string[]>([]);
  const { exibirTexto } = useDefault();
  const { createPersona, updatePersona } = usePersonaApi({ id: id });

  // Em edição os valores vêm do backend — o rascunho só se aplica à criação
  const [draft] = useState<Partial<Inputs> | undefined>(() =>
    id ? undefined : loadDraft(),
  );
  const hasDraft = Boolean(draft);

  const formMethods = useForm<Inputs>({
    defaultValues: { ...defaultValues, ...(draft ?? {}) },
  });

  useEffect(() => {
    if (id) return undefined;
    const subscription = formMethods.watch((values) => {
      try {
        localStorage.setItem(PERSONA_DRAFT_KEY, JSON.stringify(values));
      } catch {
        // storage cheio/indisponível: segue sem autosave
      }
    });
    return () => subscription.unsubscribe();
  }, [id, formMethods]);

  const discardDraft = () => {
    localStorage.removeItem(PERSONA_DRAFT_KEY);
    formMethods.reset(defaultValues);
  };

  /**
   * Valida apenas os campos da etapa atual contra o schema da persona
   * (issue #35): o usuário recebe feedback imediato ao avançar, em vez de
   * descobrir tudo no submit final.
   */
  const validateStep = async (fields: string[]): Promise<string[]> => {
    const data = formMethods.getValues();
    const schema = createPersonaSchema(data.model ?? "", exibirTexto);
    const clone = { ...data, age: Number(data.age) };
    const result = await schema.safeParseAsync(clone);
    if (result.success) return [];
    return result.error.errors
      .filter((e) => e.path.length > 0 && fields.includes(String(e.path[0])))
      .map((e) => e.message);
  };

  const submitWith = (mutate: (data: Inputs) => Promise<unknown>) => {
    const submit: SubmitHandler<Inputs> = async (data) => {
      data.age = Number(data.age);

      const schema = createPersonaSchema(data.model, exibirTexto);
      const result = await schema.safeParseAsync(data);

      if (result.success) {
        await mutate(data);
        // Rascunho consumido com a criação bem-sucedida (issue #47)
        localStorage.removeItem(PERSONA_DRAFT_KEY);
      } else {
        const errors = result.error.errors.map((e) => e.message);
        setErrors(errors);
      }
    };
    return submit;
  };

  const onCreateSubmit = submitWith((data) => createPersona.mutateAsync(data));
  const onUpdateSubmit = submitWith((data) => updatePersona.mutateAsync(data));

  return {
    errors,
    hasDraft,
    discardDraft,
    validateStep,
    onCreateSubmit,
    onUpdateSubmit,
    formMethods,
  };
};

export default usePersonaForm;
