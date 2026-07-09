import { createQueryKeys } from "@lukemorales/query-key-factory";

export const patientsKeys = createQueryKeys("patients", {
  patientsListById: (id: string) => ({
    queryKey: ["patients", id],
  }),
  chartsByPatientId: (id: string) => ({
    queryKey: ["charts", id],
  }),
  cvrHistoryByPatientId: (id: string) => ({
    queryKey: ["cvrHistory", id],
  }),
});
