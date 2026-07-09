import { LineChart } from "@mui/x-charts";
import { useTranslations } from "next-intl";
import { IPatientByDoctor } from "../core/interfaces";
import { useQuery } from "@tanstack/react-query";
import { patientsKeys } from "../core/keys";
import {
  chartsByPatientId,
  cvrHistoryByPatientId,
  parseCvrPercentForChart,
} from "../core/queries";
import lodash from "lodash";
import EmptyPatients from "@/components/images/emptyPatientsImage";
import { DateTime } from "luxon";

interface ChartsGridProps {
  currentPatient: IPatientByDoctor | null;
}

export default function ChartsGrid({ currentPatient }: ChartsGridProps) {
  const t = useTranslations("dashboard.patients");
  const patientId = currentPatient?.patient.id ?? "";

  const chartsQuery = useQuery({
    queryKey: patientsKeys.chartsByPatientId(patientId).queryKey,
    queryFn: async () => {
      return await chartsByPatientId(patientId);
    },
    enabled: !!currentPatient,
  });

  const cvrHistoryQuery = useQuery({
    queryKey: patientsKeys.cvrHistoryByPatientId(patientId).queryKey,
    queryFn: async () => {
      return await cvrHistoryByPatientId(patientId);
    },
    enabled: !!currentPatient,
  });

  const cvrDataset =
    cvrHistoryQuery.data?.map((row) => {
      const date = DateTime.fromISO(row.timestamp);
      return {
        label: date.toFormat("dd-MM-yy HH:mm"),
        value: parseCvrPercentForChart(row.value),
      };
    }) ?? [];

  const hasCharts = (chartsQuery.data ?? []).length > 0;
  const hasCvr = cvrDataset.length > 0;
  const chartsLoading = chartsQuery.isLoading || cvrHistoryQuery.isLoading;

  return (
    <section className="bg-white mt-4 flex flex-col grow">
      {!currentPatient && (
        <div className="flex flex-col grow items-center justify-center">
          <div>
            <EmptyPatients width={220} height={220} />
          </div>
          <div className="max-w-96 text-center text-md">
            {t("searchPatients")}
          </div>
        </div>
      )}
      {chartsLoading && (
        <div className="flex justify-center items-center h-80">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-500"></div>
        </div>
      )}
      {!chartsLoading && !hasCharts && !hasCvr && currentPatient && (
        <div className="flex justify-center items-center h-80">
          <div>No hay datos</div>
        </div>
      )}

      {!chartsLoading && (hasCharts || hasCvr) && (
        <div className="p-4">
          <div className="text-xl font-bold">{t("data.label")}</div>
          <div className="grid grid-cols-2 gap-4">
            {hasCvr && (
              <div className="col-span-2 flex grow h-80 min-h-[320px]">
                <LineChart
                  dataset={cvrDataset as []}
                  xAxis={[
                    {
                      id: "Fecha",
                      dataKey: "label",
                      scaleType: "band",
                    },
                  ]}
                  series={[
                    {
                      dataKey: "value",
                      label: t("data.cardiovascularRiskSeries"),
                      valueFormatter: (v: number | null) =>
                        v == null ? "" : `${v}%`,
                      color: "#b71c1c",
                      showMark: cvrDataset.length <= 24,
                    },
                  ]}
                />
              </div>
            )}
            {chartsQuery.data?.map((chart, idx) => {
              return (
                <div key={idx + 1} className="flex grow h-80">
                  <LineChart
                    dataset={chart.data as []}
                    xAxis={[
                      {
                        id: "Fecha",
                        dataKey: "label",
                        scaleType: "band",
                      },
                    ]}
                    series={[
                      {
                        dataKey: "value",
                        label: `${chart.biological_variable_name} (${chart.biological_variable_unit})`,
                        color: "#4a27d4",
                        showMark: false,
                      },
                      {
                        data: lodash.times(chart.data.length, () => {
                          return chart.mean;
                        }),
                        label: `Media (${chart.biological_variable_unit})`,
                        showMark: false,
                      },
                    ]}
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
