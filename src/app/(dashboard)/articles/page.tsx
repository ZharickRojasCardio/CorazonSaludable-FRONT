"use client";

import HeaderSection from "@/components/dashboard/headerSection";
import { useState } from "react";
import AddThemeSection, { AddThemeModal } from "./_sections/AddThemeSection";
import AddDocumentSection, {
  AddArticleModal,
} from "./_sections/AddArticleSection";
import ArticleDetail from "./_sections/ArticleDetail";
import { useTranslations } from "next-intl";
import { useMutation, useQuery } from "@tanstack/react-query";
import { articlesKeys } from "./_core/queries/keys";
import {
  createArticle,
  createTheme,
  getAllArticlesByTheme,
  getAllThemes,
} from "./_core/queries/queries";
import { Article } from "@/domain/articles/models/article";
import { AddThemeDTO } from "@/domain/articles/dtos/addTheme.dto";
import { queryClient } from "@/infrastructure/utils/queryProvider";
import { Alert, Breadcrumbs, Snackbar } from "@mui/material";
import { AddArticleDTO } from "@/domain/articles/dtos/addArticle.dto";
import EditArticleModal from "./_sections/EditArticleModal";
import EditThemeModal from "./_sections/EditThemeModal";
import { Theme } from "@/domain/articles/models/theme";

export default function Articles() {
  const t = useTranslations("dashboard.articles");

  const [isAddThemeModalOpen, setIsAddThemeModalOpen] =
    useState<boolean>(false);

  const [isAddDocumentModalOpen, setIsAddDocumentModalOpen] =
    useState<boolean>(false);

  const [isSnackbarOpen, setIsSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );

  const [currentTheme, setCurrentTheme] = useState<Theme | null>(null);
  const [currentArticle, setCurrentArticle] = useState<Article | null>(null);

  const [isArticleEditModalOpen, setIsArticleEditModalOpen] =
    useState<boolean>(false);

  const [isEditThemeModalOpen, setIsEditThemeModalOpen] =
    useState<boolean>(false);

  const handleAddThemeModalOpen = () => {
    setIsAddThemeModalOpen((prev) => !prev);
  };

  const handleAddDocumentModalOpen = () => {
    setIsAddDocumentModalOpen((prev) => !prev);
  };

  const handleOnThemeClick = (theme: Theme) => {
    setCurrentArticle(null);
    setCurrentTheme(theme);
  };

  const handleOnArticleClick = (article: Article) => {
    setCurrentArticle(article);
  };

  const themes = useQuery({
    queryKey: articlesKeys.allThemes().queryKey,
    queryFn: async () => {
      return await getAllThemes();
    },
  });

  const articles = useQuery({
    queryKey: articlesKeys.articlesByTheme(currentTheme?.getId() ?? "")
      .queryKey,
    queryFn: async () => {
      return await getAllArticlesByTheme(currentTheme?.getId() ?? "");
    },
    enabled: !!currentTheme,
  });

  const createThemeMutation = useMutation({
    mutationFn: async (themeDto: AddThemeDTO) => {
      await createTheme(themeDto);
    },
    onError: (error) => {
      setSnackbarSeverity("error");
      setSnackbarMessage(error.message);
      setIsSnackbarOpen(true);
    },
    onSuccess: () => {
      setSnackbarSeverity("success");
      setSnackbarMessage(t("themes.snackbar.successCreate"));
      setIsSnackbarOpen(true);
      queryClient.invalidateQueries({
        queryKey: articlesKeys.allThemes().queryKey,
      });
    },
  });

  const createArticleMutation = useMutation({
    mutationFn: async (articleDTO: AddArticleDTO) => {
      await createArticle(articleDTO, currentTheme?.getId() ?? "");
    },
    onError: (error) => {
      setSnackbarSeverity("error");
      setSnackbarMessage(error.message);
      setIsSnackbarOpen(true);
    },
    onSuccess: () => {
      setSnackbarSeverity("success");
      setSnackbarMessage(t("documents.snackbar.successCreate"));
      setIsSnackbarOpen(true);
      queryClient.invalidateQueries({
        queryKey: articlesKeys.articlesByTheme(currentTheme?.getId() ?? "")
          .queryKey,
      });
    },
  });

  return (
    <>
      <HeaderSection title={t("label")} />
      <section className="flex p-4 grow min-h-0">
        <div className="bg-white grow">
          <div className="flex flex-col min-h-0 p-4 h-full gap-2">
            <div className="p-1">
              <Breadcrumbs aria-label="breadcrumb">
                <span>{currentTheme?.getName()}</span>
                <span>{currentArticle?.getName()}</span>
              </Breadcrumbs>
            </div>
            <div className="flex min-h-0 grow">
              <AddThemeSection
                themes={themes.data}
                isQueryLoading={themes.isLoading}
                handleAddThemeModalOpen={handleAddThemeModalOpen}
                onThemeClick={handleOnThemeClick}
                handleEditThemeModalOpen={() => {
                  setIsEditThemeModalOpen((prev) => !prev);
                }}
                onThemeDelete={(
                  snackbarMessage?: string,
                  snackbarSeverity?: "success" | "error"
                ) => {
                  setSnackbarMessage(snackbarMessage ?? "");
                  setSnackbarSeverity(snackbarSeverity ?? "success");
                  setIsSnackbarOpen(true);
                }}
              />
              <AddDocumentSection
                articles={articles.data}
                isQueryLoading={articles.isLoading}
                hidden={currentTheme === null}
                handleAddDocumentModalOpen={handleAddDocumentModalOpen}
                onArticleClick={handleOnArticleClick}
              />
              <ArticleDetail
                article={currentArticle}
                onEditClick={() => {
                  setIsArticleEditModalOpen((prev) => !prev);
                }}
              />
            </div>
          </div>
        </div>
      </section>
      <Snackbar
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        open={isSnackbarOpen}
        autoHideDuration={5000}
        onClose={() => setIsSnackbarOpen(false)}
      >
        <Alert
          severity={snackbarSeverity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
      <AddThemeModal
        open={isAddThemeModalOpen}
        onClose={handleAddThemeModalOpen}
        createTheme={createThemeMutation.mutate}
      />
      <AddArticleModal
        open={isAddDocumentModalOpen}
        currentThemeId={currentTheme?.getId() ?? ""}
        onClose={handleAddDocumentModalOpen}
        createArticle={createArticleMutation.mutate}
      />
      <EditArticleModal
        article={currentArticle}
        currentThemeId={currentTheme?.getId() ?? ""}
        open={isArticleEditModalOpen}
        defaultValues={currentArticle?.getFormObject()}
        onClose={(
          shouldUpdateDetail: boolean,
          snackbarMessage: string = "",
          snackbarSeverity: "success" | "error" = "success"
        ) => {
          setIsArticleEditModalOpen((prev) => !prev);
          if (shouldUpdateDetail) {
            setCurrentArticle(null);
            setSnackbarMessage(snackbarMessage);
            setIsSnackbarOpen(true);
            setSnackbarSeverity(snackbarSeverity);
          }
        }}
      />
      <EditThemeModal
        open={isEditThemeModalOpen}
        defaultValues={currentTheme?.getFormObject()}
        theme={currentTheme}
        onClose={(
          shouldUpdateDetail: boolean,
          snackbarMessage?: string,
          snackbarSeverity?: "success" | "error"
        ) => {
          if (shouldUpdateDetail) {
            setIsSnackbarOpen(true);
            setSnackbarMessage(snackbarMessage ?? "");
            setSnackbarSeverity(snackbarSeverity ?? "success");
          }
          setIsEditThemeModalOpen((prev) => !prev);
        }}
      />
    </>
  );
}
