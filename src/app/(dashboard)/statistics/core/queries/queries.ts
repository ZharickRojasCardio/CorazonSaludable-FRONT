import { Service } from "@/infrastructure/service";
import { StatisticsMetrics } from "./interfaces";
import { HttpMethod } from "@/infrastructure/utils/httpMethods";
import { chartsTranslations } from "@/app/(dashboard)/patients/core/queries";

export const getStatisticsCharts = async (availableYears?: number[]) => {
  let minYear = 2020;
  let maxYear = new Date().getFullYear() + 1;
  if (availableYears && availableYears.length > 0) {
    minYear = Math.min(...availableYears);
    maxYear = Math.max(...availableYears);
  }
  
  const startDate = `${minYear}-01-01`;
  const endDate = `${maxYear}-12-31`;

  const data = await Service.request<StatisticsMetrics>({
    method: HttpMethod.GET,
    url: `/biological-variable-measure/groupedByDateRange?startDate=${startDate}&endDate=${endDate}`,
  });

  Object.keys(data).forEach((key) => {
    data[key] = data[key].filter((item) => {
      return !["AGE", "GENRE", "DIABETES", "SMOKES", "HEIGHT"].includes(
        item.biological_variable_name
      );
    });

    data[key].forEach((item) => {
      item.mean = Number(item.mean.toFixed(2));
      item.min = Number(item.min.toFixed(2));
      item.max = Number(item.max.toFixed(2));
    });

    data[key] = data[key].map((item) => {
      item.biological_variable_name =
        chartsTranslations[item.biological_variable_name];

      return item;
    });
  });

  return data;
};

export const getAvailableYears = async (): Promise<number[]> => {
  const data = await Service.request<number[]>({
    method: HttpMethod.GET,
    url: "/biological-variable-measure/availableYears",
  });

  return data;
};
