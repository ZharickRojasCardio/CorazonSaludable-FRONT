"use client";

import ImageInput from "@/components/inputs/imageInput";
import {
  AddArticleDTO,
  createArticleSchema,
} from "@/domain/articles/dtos/addArticle.dto";
import { Article, ArticleStatus } from "@/domain/articles/models/article";
import { zodResolver } from "@hookform/resolvers/zod";
import AddIcon from "@mui/icons-material/Add";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  FormGroup,
  Switch,
  TextField,
} from "@mui/material";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface AddArticleSectionProps {
  articles: Article[] | undefined;
  isQueryLoading: boolean;
  hidden: boolean;
  handleAddDocumentModalOpen: () => void;
  onArticleClick: (article: Article) => void;
}

export default function AddDocumentSection({
  articles,
  isQueryLoading,
  hidden,
  handleAddDocumentModalOpen,
  onArticleClick,
}: AddArticleSectionProps) {
  const t = useTranslations("dashboard.articles.documents");

  const [currentArticleId, setCurrentArticleId] = useState<string | null>(null);

  return (
    <div
      className={`border-2 border-gray-300 basis-1/4 border-l-0 ${
        hidden ? "hidden" : ""
      }`}
    >
      <div
        className="hover:bg-[#b3a6f066] hover:cursor-pointer"
        onClick={handleAddDocumentModalOpen}
      >
        <div className="flex py-1 px-4 gap-2">
          <AddIcon className="text-[#4a27d4]" />
          <div className="text-[#4a27d4]">{t("add")}</div>
        </div>
      </div>
      <div className="flex flex-col min-h-0 h-full overflow-hidden overflow-y-auto gap-1">
        {isQueryLoading ? (
          <div className="flex justify-center">
            <CircularProgress color="inherit" />
          </div>
        ) : (
          articles?.map((article) => {
            return (
              <div
                className={`flex justify-between items-center hover:bg-slate-100 hover:cursor-pointer py-1 px-4 ${
                  currentArticleId === article.getId() && "bg-slate-200"
                }`}
                key={article.getId()}
                onClick={() => {
                  setCurrentArticleId(() => {
                    return article.getId();
                  });
                  onArticleClick(article);
                }}
              >
                <div>{article.getName()}</div>
                {article.isDraft() && (
                  <div>
                    <span className="text-xs/5 text-gray-600">
                      {t("draft")}
                    </span>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

interface AddArticleModalProps {
  open: boolean;
  currentThemeId: string | null;
  onClose: () => void;
  createArticle: (data: AddArticleDTO) => void;
}

export function AddArticleModal({
  open,
  onClose,
  createArticle,
}: AddArticleModalProps) {
  const t = useTranslations("dashboard.articles.documents");
  const [currentArticleStatus, setCurrentArticleStatus] =
    useState<ArticleStatus>(ArticleStatus.DRAFT);

  const isPublished = currentArticleStatus === ArticleStatus.PUBLISHED;

  const form = useForm<AddArticleDTO>({
    resolver: zodResolver(createArticleSchema),
  });

  const { register, handleSubmit, clearErrors, reset, formState, setValue } =
    form;

  const onSubmit = (data: AddArticleDTO) => {
    createArticle(data);
    onClose();
    reset();
  };

  const handleOnClose = () => {
    onClose();
    reset();
    clearErrors();
  };

  const handlePublishArticle = () => {
    if (currentArticleStatus === ArticleStatus.DRAFT) {
      setCurrentArticleStatus(ArticleStatus.PUBLISHED);
      setValue("status", ArticleStatus.PUBLISHED);
    } else {
      setCurrentArticleStatus(ArticleStatus.DRAFT);
      setValue("status", ArticleStatus.DRAFT);
    }
  };

  return (
    <Dialog
      open={open}
      maxWidth="xl"
      fullWidth
      onClose={handleOnClose}
      slotProps={{
        paper: {
          component: "form",
          onSubmit: handleSubmit(onSubmit),
        },
      }}
    >
      <DialogTitle>
        <div className="flex justify-between items-center">
          <div>{t("modal.title")}</div>
          <div>
            <FormGroup>
              <FormControlLabel
                control={
                  <Switch
                    checked={isPublished}
                    onChange={handlePublishArticle}
                  />
                }
                label={t("actions.publish")}
              />
            </FormGroup>
          </div>
        </div>
      </DialogTitle>
      <DialogContent>
        <ImageInput
          label={t("modal.portrait.label")}
          register={register("imageFile")}
          fieldError={formState.errors.imageFile}
          setValue={setValue<"imageFile">}
          resetField={form.resetField<"imageFile">}
        />
        <TextField
          label={t("modal.documentTitle")}
          size="small"
          margin="dense"
          fullWidth
          multiline
          slotProps={{
            htmlInput: {
              maxLength: 50,
            },
          }}
          {...register("name")}
          error={!!formState.errors.name}
          helperText={formState.errors.name?.message}
        />
        <TextField
          label={t("modal.description")}
          size="small"
          margin="dense"
          fullWidth
          multiline
          minRows={2}
          slotProps={{
            htmlInput: {
              maxLength: 100,
            },
          }}
          {...register("description")}
          error={!!formState.errors.description}
          helperText={formState.errors.description?.message}
        />
        <TextField
          label={t("modal.content")}
          size="small"
          margin="dense"
          fullWidth
          multiline
          minRows={15}
          slotProps={{
            htmlInput: {
              maxLength: 600,
            },
          }}
          {...register("text")}
          error={!!formState.errors.text}
          helperText={formState.errors.text?.message}
        />
        <TextField
          label={t("modal.authors")}
          size="small"
          margin="dense"
          fullWidth
          multiline
          {...register("author")}
          error={!!formState.errors.author}
          helperText={formState.errors.author?.message}
        />
        <TextField
          label={t("modal.references")}
          size="small"
          margin="dense"
          fullWidth
          multiline
          {...register("references")}
          error={!!formState.errors.references}
          helperText={formState.errors.references?.message}
        />
      </DialogContent>
      <DialogActions>
        <Button
          variant="contained"
          size="small"
          color="warning"
          onClick={handleOnClose}
          style={{
            textTransform: "none",
          }}
        >
          {t("actions.cancel")}
        </Button>
        <Button
          variant="contained"
          size="small"
          type="submit"
          style={{
            backgroundColor: "#6547da",
            textTransform: "none",
          }}
        >
          {t("actions.add")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
