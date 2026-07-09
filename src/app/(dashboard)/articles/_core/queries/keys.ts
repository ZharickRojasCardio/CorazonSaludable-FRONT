import { createQueryKeys } from "@lukemorales/query-key-factory";

export const articlesKeys = createQueryKeys("articles", {
  allThemes: () => ({
    queryKey: ["themes"],
  }),
  articlesByTheme: (themeId: string) => ({
    queryKey: ["documents", themeId],
  }),
});
