import { Service } from "@/infrastructure/service";
import { HttpMethod } from "@/infrastructure/utils/httpMethods";
import { ICvrHistoryPoint, IMetrics, IPatientsSearch } from "./interfaces";
import { DateTime } from "luxon";

type chartsTranslationsType = Record<string, string>;
export const chartsTranslations: chartsTranslationsType = {
  TRIGLYCERIDES: "Triglicéridos",
  WEIGHT: "Peso",
  SYSTOLIC: "Presión sistolica",
  DIASTOLIC: "Presión diastolica",
  TOTAL_CHOLESTEROL: "Colesterol total",
  HDL: "HDL",
  LDL: "LDL",
  GLUCOSE: "Glucosa",
  HEIGHT: "Altura",
  ABDOMINAL_PERIMETER: "Perímetro abdominal",
};

export const listPatientsById = async (
  id: string
): Promise<IPatientsSearch> => {
  const data = await Service.request<IPatientsSearch>({
    method: HttpMethod.GET,
    url: `/patient-by-doctor/patient/${id}`,
  });

  data.items.forEach((item) => {
    item.patient.age = Math.floor(
      DateTime.now().diff(DateTime.fromISO(item.patient.birthday), "year").years
    );
  });

  return data;
};

export const chartsByPatientId = async (id: string): Promise<IMetrics[]> => {
  const data = await Service.request<IMetrics[]>({
    method: HttpMethod.GET,
    url: `/biological-variable-measure/byPatientByDateRange?userID=${id}&startDate=2025-01-01&endDate=2026-06-29`,
  });

  data.forEach((item) => {
    item.mean = Number(item.mean.toFixed(2));
    item.min = Number(item.min.toFixed(2));
    item.max = Number(item.max.toFixed(2));
  });

  const filteredData = data.filter((item) => {
    return !["AGE", "GENRE", "DIABETES", "SMOKES"].includes(
      item.biological_variable_name
    );
  });

  const mappedData = filteredData.map((item) => {
    item.biological_variable_name =
      chartsTranslations[item.biological_variable_name];
    item.data = item.data.map((dataItem) => {
      const date = DateTime.fromISO(dataItem.label);
      dataItem.label = date.toFormat("dd-MM-yy HH:mm");
      dataItem.value = Number(dataItem.value.toFixed(2));
      return dataItem;
    });
    return item;
  });

  return mappedData;
};

export function parseCvrPercentForChart(value: string): number {
  const match = value.trim().match(/[\d.]+/);
  if (!match) return 0;
  const n = parseFloat(match[0]);
  return Number.isFinite(n) ? Number(n.toFixed(2)) : 0;
}

export const cvrHistoryByPatientId = async (
  patientId: string
): Promise<ICvrHistoryPoint[]> => {
  const data = await Service.request<ICvrHistoryPoint[]>({
    method: HttpMethod.GET,
    url: `/cardiovascular-risk/history?patientID=${encodeURIComponent(patientId)}`,
  });
  return Array.isArray(data) ? data : [];
};
