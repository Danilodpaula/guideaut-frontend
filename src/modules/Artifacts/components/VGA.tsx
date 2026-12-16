import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useI18n } from "@/core/i18n/I18nContext";
import { useTheme } from "@/core/theme/ThemeContext";
import { useVGA } from "../hooks/useVGA";
import useDefault from "../hooks/useDefault";

interface Props {
  interactionList: string[];
  cognitionList: string[];
  communicationList: string[];
  behaviorList: string[];
}

const VGA = ({
  interactionList,
  cognitionList,
  communicationList,
  behaviorList,
}: Props) => {
  const { dataVGA } = useVGA({
    interactionList,
    cognitionList,
    communicationList,
    behaviorList,
  });

  const { exibirTexto } = useDefault();
  const { t } = useI18n();
  const { theme } = useTheme();

  // Cor da linha a partir do token --heading (issue #50); o SVG do recharts
  // não resolve var() em atributos, então espelhamos o valor por tema —
  // mantenha em sincronia com src/index.css
  const lineColor = theme === "dark" ? "hsl(199 94% 68%)" : "hsl(199 96% 26%)";

  return (
    <div>
      <ResponsiveContainer width={"100%"} height={300}>
        <LineChart
          data={dataVGA}
          margin={{
            top: 20,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <CartesianGrid strokeDasharray={"3 3"} />
          <XAxis dataKey={exibirTexto("pt", "en")} />
          <YAxis unit={"%"} />
          <Tooltip formatter={(value) => `${value}%`} />
          <Legend />
          {/* "Proporção selecionada" em vez de comprometimento/impairment:
              a métrica conta opções marcadas por domínio e não mede déficit (issue #46) */}
          <Line
            type={"linear"}
            dataKey={"percentage"}
            stroke={lineColor}
            name={exibirTexto(
              "Proporção selecionada por domínio",
              "Selected share per domain",
            )}
          />
        </LineChart>
      </ResponsiveContainer>
      {/* Fundamenta a métrica e desmente qualquer leitura de "gravidade" (issue #46) */}
      <p className="mt-1 text-xs text-muted-foreground">
        {t("persona.vgaCaption")}
      </p>
    </div>
  );
};

export default VGA;
