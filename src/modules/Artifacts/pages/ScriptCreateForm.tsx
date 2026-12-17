import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import ExportPDFButton from "../components/ExportPDFButton";
import useAuthGuard from "../hooks/useAuthGuard";
import useDefault from "../hooks/useDefault";
import BackToArtifactsPageButton from "../components/BackToArtifactsPageButton";
import useScriptForm from "../hooks/useScriptForm";
import ScriptSaveButton from "../components/ScriptSaveButton";
import ScriptAddQuestionButton from "../components/ScriptAddQuestionButton";
import ScriptFixedQuestions from "../components/ScriptFixedQuestions";
import ScriptNewQuestions from "../components/ScriptNewQuestions";

const ScriptCreateForm = () => {
  useAuthGuard();
  const { exibirTexto, contentRef, location } = useDefault();
  const { formType } = location.state || {};
  const {
    sections,
    questions,
    addQuestion,
    createSubmit,
    setShowSaveDialog,
    showSaveDialog,
    roteiroName,
    setRoteiroName,
    getTitle,
    setShowAddQuestionDialog,
    showAddQuestionDialog,
    newQuestionSection,
    setNewQuestionSection,
    newQuestionText,
    setNewQuestionText,
    newQuestions,
    removeQuestion,
  } = useScriptForm({ formType: formType });
  const fixedQuestions = questions(formType);
  const fixedSections = sections(formType);
  const title = getTitle(formType);

  return (
    <div className="mx-auto my-4 w-full max-w-3xl px-4 sm:my-8 2xl:max-w-4xl 3xl:max-w-5xl 4xl:max-w-6xl">
      <div className="flex items-center justify-between mb-6">
        <BackToArtifactsPageButton path="scripts" />
      </div>
      <Card ref={contentRef}>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle>{exibirTexto(title.pt, title.en)}</CardTitle>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center pb-4">
            <div className="flex flex-row items-center justify-between gap-4 sm:gap-10 w-full m-2 sm:m-5">
              <p className="font-bold">
                {exibirTexto("Perguntas: ", "Questions: ")}
              </p>
              <ScriptAddQuestionButton
                fixedSections={fixedSections}
                addQuestion={addQuestion}
                setShowAddQuestionDialog={setShowAddQuestionDialog}
                showAddQuestionDialog={showAddQuestionDialog}
                newQuestionSection={newQuestionSection}
                setNewQuestionSection={setNewQuestionSection}
                newQuestionText={newQuestionText}
                setNewQuestionText={setNewQuestionText}
              />
            </div>
            <div className="flex flex-col">
              <ScriptFixedQuestions
                fixedQuestions={fixedQuestions}
                fixedSections={fixedSections}
              />
              <ScriptNewQuestions
                newQuestions={newQuestions}
                fixedSections={fixedSections}
                removeFn={removeQuestion}
              />
            </div>
          </div>
        </CardContent>
      </Card>
      <div className="flex items-center justify-evenly">
        <ScriptSaveButton
          submitAction={createSubmit}
          setShowSaveDialog={setShowSaveDialog}
          showSaveDialog={showSaveDialog}
          roteiroName={roteiroName}
          setRoteiroName={setRoteiroName}
        />
        <ExportPDFButton
          filename={`script_${
            roteiroName.trim().length > 0 ? roteiroName : crypto.randomUUID()
          }_${Date.now()}`}
          pageRef={contentRef}
        />
      </div>
    </div>
  );
};

export default ScriptCreateForm;
