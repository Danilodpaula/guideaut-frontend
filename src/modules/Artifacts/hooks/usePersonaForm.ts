import { useState } from "react";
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

const usePersonaForm = ({ id }: Props) => {
  const [errors, setErrors] = useState<string[]>([]);
  const { exibirTexto } = useDefault();
  const { createPersona, updatePersona } = usePersonaApi({ id: id });

  const formMethods = useForm<Inputs>({
    defaultValues: {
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
    },
  });

  const submitWith = (mutate: (data: Inputs) => Promise<unknown>) => {
    const submit: SubmitHandler<Inputs> = async (data) => {
      data.age = Number(data.age);

      const schema = createPersonaSchema(data.model, exibirTexto);
      const result = await schema.safeParseAsync(data);

      if (result.success) {
        await mutate(data);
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
    onCreateSubmit,
    onUpdateSubmit,
    formMethods,
  };
};

export default usePersonaForm;
