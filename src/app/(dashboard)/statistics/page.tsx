"use client";
import { DateTime } from "luxon";
import lodash from "lodash";
import {
  CircularProgress,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";
import { BarChart } from "@mui/x-charts";
import { useTranslations } from "next-intl";
import HeaderSection from "@/components/dashboard/headerSection";
import { useQuery } from "@tanstack/react-query";
import { statisticsKeys } from "./core/queries/keys";
import { getStatisticsCharts, getAvailableYears } from "./core/queries/queries";
import { useState, useEffect } from "react";

export default function StatisticsPage() {
  const t = useTranslations("dashboard.statistics");
  const [currentYear, setCurrentYear] = useState<string>(
    DateTime.now().year.toString()
  );

  const availableYearsQuery = useQuery({
    queryKey: statisticsKeys.availableYears().queryKey,
    queryFn: async () => {
      return await getAvailableYears();
    },
  });

  const statisticsQuery = useQuery({
    queryKey: statisticsKeys.allStatistics(availableYearsQuery.data).queryKey,
    queryFn: async () => {
      return await getStatisticsCharts(availableYearsQuery.data);
    },
    enabled: !!availableYearsQuery.data, // Solo ejecutar cuando tengamos los años disponibles
  });

  useEffect(() => {
    if (availableYearsQuery.data && availableYearsQuery.data.length > 0) {
      const currentYearExists = availableYearsQuery.data.includes(
        parseInt(currentYear, 10)
      );
      if (!currentYearExists) {
        setCurrentYear(availableYearsQuery.data[0].toString());
      }
    }
  }, [availableYearsQuery.data, currentYear]);

  return (
    <>
      <HeaderSection title={t("label")} />
      <div className="px-4 pt-4">
        <header className="bg-white">
          <div className="p-4">
            <div className="flex flex-row pt-4">
              <div className="grow flex flex-wrap gap-4">
                <div className="w-72">
                  <FormControl fullWidth size="small" variant="outlined">
                    <InputLabel>{"Filtrar por año"}</InputLabel>
                    <Select
                      label={"Filtrar por año"}
                      value={currentYear}
                      onChange={(e) => setCurrentYear(e.target.value)}
                      disabled={availableYearsQuery.isLoading}
                    >
                      {availableYearsQuery.data?.map((year) => (
                        <MenuItem key={year} value={year.toString()}>
                          {year}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </div>
              </div>
            </div>
          </div>
        </header>
      </div>
      <div className="px-4">
        <Divider className="px-4" sx={{ maxWidth: "100%", width: "100%" }} />
      </div>
      <div className="px-4 ">
        <section className="bg-white">
          <div className="p-4">
            {statisticsQuery.isLoading && (
              <div className="flex justify-center items-center h-96">
                <div>
                  <CircularProgress />
                </div>
              </div>
            )}
            {
              <div className="grid grid-cols-1 gap-2">
                {statisticsQuery.data &&
                  Object.entries(statisticsQuery.data).map((value) => {
                    const [key, data] = value;
                    if (key === currentYear) {
                      return data.map((chart) => {
                        return (
                          <div
                            key={chart.biological_variable_name}
                            className="flex grow h-80"
                          >
                            <BarChart
                              dataset={chart.data as []}
                              xAxis={[
                                {
                                  id: "Mes",
                                  dataKey: "label",
                                  scaleType: "band",
                                },
                              ]}
                              series={[
                                {
                                  dataKey: "value",
                                  label: `Promedio de ${chart.biological_variable_name} (${chart.biological_variable_unit})`,
                                  color: "#4a27d4",
                                },
                                {
                                  data: lodash.times(chart.data.length, () => {
                                    return chart.mean;
                                  }),
                                  label: `Media (${chart.biological_variable_unit})`,
                                },
                              ]}
                            />
                          </div>
                        );
                      });
                    }

                    return;
                  })}
              </div>
            }
          </div>
        </section>
      </div>
    </>
  );
}
