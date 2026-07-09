import { createQueryKeys } from "@lukemorales/query-key-factory";

export const statisticsKeys = createQueryKeys("statistics", {
  allStatistics: (availableYears?: number[]) => ({
    queryKey: ["statistics", availableYears],
  }),
  availableYears: () => ({
    queryKey: ["statistics", "availableYears"],
  }),
});
