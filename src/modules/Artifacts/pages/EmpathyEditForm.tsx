import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import BackToArtifactsPageButton from "../components/BackToArtifactsPageButton";
import Behavior from "../components/Behavior";
import Cognition from "../components/Cognition";
import Communication from "../components/Communication";
import EmpathyConfirmation from "../components/EmpathyConfirmation";
import EmpathyMotivations from "../components/EmpathyMotivations";
import Interaction from "../components/Interaction";
import PersonalData from "../components/PersonalData";
import SubmitButton from "../components/SubmitButton";
import useAuthGuard from "../hooks/useAuthGuard";
import useDefault from "../hooks/useDefault";
import useEmpathyApi from "../hooks/useEmpathyApi";
import useEmpathyForm from "../hooks/useEmpathyForm";
import { FormProvider } from "react-hook-form";

const EmpathyEditForm = () => {
  useAuthGuard();
  const { exibirTexto, id } = useDefault();
  const { findOneEmpathy } = useEmpathyApi({ id: id });
  const { data, refetch, isError, isFetching } = findOneEmpathy;
  const [step, setStep] = useState(0);
  const { formMethods, onUpdateSubmit, errors } = useEmpathyForm({ id: id });

  const steps = [
    <PersonalData />,
    <EmpathyMotivations />,
    <Interaction />,
    <Cognition />,
    <Communication />,
    <Behavior />,
    <EmpathyConfirmation />,
  ];

  useEffect(() => {
    refetch();
  }, [refetch]);

  useEffect(() => {
    if (data) {
      formMethods.reset(data);
    }
  }, [data]);

  if (isFetching) {
    return <p>{exibirTexto("Carregando...", "Loading...")}</p>;
  }

  if (isError) {
    return <p>{exibirTexto("Algo deu errado!", "Something went wrong!")}</p>;
  }

  if (!data) {
    return (
      <p>
        {exibirTexto(
          "Nenhum mapa de empatia encontrado!",
          "No empathy map found!",
        )}
      </p>
    );
  }

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  return (
    <div className="mx-auto p-4">
      <BackToArtifactsPageButton path="empathy" />
      <FormProvider {...formMethods}>
        <form
          onSubmit={formMethods.handleSubmit(onUpdateSubmit)}
          className="mx-auto p-4"
        >
          <h2 className="font-bold text-[30px] text-[#20B4F8] pb-[25px]">
            {exibirTexto("Editar Mapa de Empatia", "Edit Empathy Map")}
          </h2>
          <div className="p-4 border rounded mb-4">{steps[step]}</div>
          <div className="flex flex-wrap gap-3 sm:gap-5">
            {step !== 0 && (
              <Button onClick={back} type="button">
                {exibirTexto("Voltar", "Back")}
              </Button>
            )}
            {step !== steps.length - 1 && (
              <Button onClick={next} type="button">
                {exibirTexto("Próximo", "Next")}
              </Button>
            )}
            {step === steps.length - 1 && <SubmitButton />}
          </div>
        </form>
      </FormProvider>
      {errors.length > 0 && (
        <p className="font-bold text-red-600">{errors[0]}</p>
      )}
    </div>
  );
};

export default EmpathyEditForm;
