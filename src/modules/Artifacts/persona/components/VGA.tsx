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
import { useVGA } from "../hooks/useVGA";
import useDefault from "../../hooks/useDefault";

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

  // P-14: equivalente textual do gráfico para leitores de tela
  const summary = dataVGA
    .map((item) => `${exibirTexto(item.pt, item.en)}: ${item.percentage}%`)
    .join("; ");

  return (
    <div>
      {/* P-14: resumo textual anunciável — WCAG 1.1.1 */}
      <p className="sr-only">
        {exibirTexto(
          "Nível de comprometimento por dimensão: ",
          "Level of impairment per dimension: ",
        )}
        {summary}
      </p>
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
          {/* P-14: interval=0 + fonte menor — todas as 4 dimensões visíveis no eixo X */}
          <XAxis
            dataKey={exibirTexto("pt", "en")}
            interval={0}
            tick={{ fontSize: 11 }}
          />
          <YAxis unit={"%"} />
          <Tooltip formatter={(value) => `${value}%`} />
          <Legend />
          <Line
            type={"linear"}
            dataKey={"percentage"}
            stroke={"#0B7AB8"}
            name={exibirTexto(
              "Nível de Comprometimento",
              "Level of Impairment",
            )}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default VGA;
