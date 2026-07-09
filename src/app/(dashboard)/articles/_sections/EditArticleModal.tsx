import {
  EditArticleDTO,
  editArticleSchema,
} from "@/domain/articles/dtos/editArticle.dto";
import { Article, ArticleStatus } from "@/domain/articles/models/article";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormGroup,
  Switch,
  TextField,
} from "@mui/material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  deletArticle,
  getArticleImage,
  updateArticle,
} from "../_core/queries/queries";
import { queryClient } from "@/infrastructure/utils/queryProvider";
import { articlesKeys } from "../_core/queries/keys";
import ConfirmDeleteModal from "@/components/modals/confirmDeleteModal";
import { useTranslations } from "next-intl";
import ImageInput from "@/components/inputs/imageInput";

interface EditArticleModalProps {
  article: Article | null;
  defaultValues: Partial<EditArticleDTO> | undefined;
  currentThemeId: string | null;
  open: boolean;
  onClose: (
    shouldUpdateDetail: boolean,
    snackbarMessage?: string,
    snackbarSeverity?: "success" | "error"
  ) => void;
}

export default function EditArticleModal({
  article,
  defaultValues,
  currentThemeId,
  open,
  onClose,
}: EditArticleModalProps) {
  const t = useTranslations("dashboard.articles.documents");

  const imageQuery = useQuery({
    queryKey: ["image", article?.getId()],
    queryFn: async () => {
      return await getArticleImage(article?.getId() ?? "");
    },
    enabled: article?.getId() !== undefined,
  });

  const [isConfirmationDeleteOpen, setIsConfirmationDeleteOpen] =
    useState<boolean>(false);

  const [currentArticleStatus, setCurrentArticleStatus] = useState<
    ArticleStatus | undefined
  >(defaultValues?.status);

  const isPublished = currentArticleStatus === ArticleStatus.PUBLISHED;

  const form = useForm<EditArticleDTO>({
    resolver: zodResolver(editArticleSchema),
    defaultValues: defaultValues,
  });

  useEffect(() => {
    if (article) {
      form.reset(defaultValues);
      setCurrentArticleStatus(defaultValues?.status);
    }
  }, [article, defaultValues, form]);

  const {
    register,
    formState: { isDirty },
    handleSubmit,
    setValue,
    resetField,
  } = form;

  const handlePublishArticle = () => {
    if (currentArticleStatus === ArticleStatus.DRAFT) {
      setCurrentArticleStatus(ArticleStatus.PUBLISHED);
      setValue("status", ArticleStatus.PUBLISHED, {
        shouldDirty: true,
      });
    } else {
      setCurrentArticleStatus(ArticleStatus.DRAFT);
      setValue("status", ArticleStatus.DRAFT, {
        shouldDirty: true,
      });
    }
  };

  const editArticleMutation = useMutation({
    mutationFn: async (editArticleDTO: EditArticleDTO) => {
      await updateArticle(
        article?.getId() ?? "",
        currentThemeId ?? "",
        editArticleDTO
      );
    },
    onError: (error) => {
      onClose(true, error.message, "error");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: articlesKeys.articlesByTheme(currentThemeId ?? "").queryKey,
      });
      queryClient.invalidateQueries({
        queryKey: ["image", article?.getId()],
      });
      onClose(true, t("snackbar.successUpdate"));
    },
  });

  const deleteArticleMutation = useMutation({
    mutationFn: async () => {
      await deletArticle(article?.getId() ?? "");
    },

    onError: (error) => {
      setIsConfirmationDeleteOpen(false);
      onClose(true, error.message, "error");
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: articlesKeys.articlesByTheme(currentThemeId ?? "").queryKey,
      });
      setIsConfirmationDeleteOpen(false);
      onClose(true, t("snackbar.successDelete"));
    },
  });

  const onSubmit = (data: EditArticleDTO) => {
    editArticleMutation.mutate(data);
  };

  return (
    <>
      <Dialog
        open={open}
        maxWidth="xl"
        fullWidth
        onClose={() => {
          onClose(false);
        }}
        slotProps={{
          paper: {
            component: "form",
            onSubmit: handleSubmit(onSubmit),
          },
        }}
      >
        <DialogTitle>
          <div className="flex justify-between items-center">
            <div>
              <span className="font-bold">{t("modal.titleEdit")}</span>
              <span>{article?.getName()}</span>
            </div>
            <div>
              <FormGroup>
                <FormControlLabel
                  control={
                    <Switch
                      checked={isPublished}
                      onChange={handlePublishArticle}
                    />
                  }
                  label={t("modal.actions.publish")}
                />
              </FormGroup>
            </div>
          </div>
        </DialogTitle>
        <DialogContent>
          <div className="flex grow items-center justify-center pb-6 w-full min-w-full">
            {
              <ImageInput
                label="Portada"
                register={register("imageFile")}
                fieldError={form.formState.errors.imageFile}
                setValue={setValue<"imageFile">}
                defaultValue={imageQuery.data}
                resetField={resetField<"imageFile">}
              />
            }
          </div>
          <div className="min-h-0 flex gap-2 h-full">
            <div className="grow">
              <div>
                <TextField
                  label={t("modal.name")}
                  fullWidth
                  size="small"
                  margin="dense"
                  multiline
                  {...register("name")}
                />
              </div>
              <div>
                <TextField
                  label={t("modal.description")}
                  fullWidth
                  size="small"
                  margin="dense"
                  multiline
                  {...register("description")}
                />
              </div>
              <div>
                <TextField
                  label={t("modal.authors")}
                  fullWidth
                  size="small"
                  margin="dense"
                  multiline
                  {...register("author")}
                />
              </div>
              <div>
                <TextField
                  label={t("modal.references")}
                  fullWidth
                  size="small"
                  margin="dense"
                  multiline
                  {...register("references")}
                />
              </div>
            </div>
            <div className="grow flex flex-col min-h-0 h-full overflow-auto max-h-full">
              <div>
                <TextField
                  label={t("modal.content")}
                  minRows={30}
                  fullWidth
                  size="small"
                  margin="dense"
                  multiline
                  {...register("text")}
                />
              </div>
            </div>
          </div>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            size="small"
            color="warning"
            onClick={() => {
              onClose(false);
            }}
            style={{
              textTransform: "none",
            }}
          >
            {t("modal.actions.cancel")}
          </Button>
          <Button
            variant="contained"
            size="small"
            color="error"
            onClick={() => {
              setIsConfirmationDeleteOpen(true);
            }}
            style={{
              textTransform: "none",
            }}
          >
            {t("modal.actions.delete")}
          </Button>
          <Button
            variant="contained"
            size="small"
            type="submit"
            disabled={!isDirty}
            style={{
              backgroundColor: "#6547da",
              textTransform: "none",
            }}
          >
            {t("modal.actions.save")}
          </Button>
        </DialogActions>
      </Dialog>
      <ConfirmDeleteModal
        open={isConfirmationDeleteOpen}
        title={t("modal.titleDelete")}
        onClose={() => {
          setIsConfirmationDeleteOpen((prev) => !prev);
        }}
        onConfirm={deleteArticleMutation.mutate}
      />
    </>
  );
}
