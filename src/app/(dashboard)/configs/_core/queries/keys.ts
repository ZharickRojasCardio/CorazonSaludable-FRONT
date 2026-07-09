import { createQueryKeys } from "@lukemorales/query-key-factory";

export const systemOptionsKeys = createQueryKeys("systemOptions", {
  allSystemOptions: () => ({
    queryKey: ["systemOptions"],
  }),
});
