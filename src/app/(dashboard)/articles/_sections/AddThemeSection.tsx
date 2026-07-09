"use client";
import { Theme } from "@/domain/articles/models/theme";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Menu,
  MenuItem,
  TextField,
} from "@mui/material";
import { useTranslations } from "next-intl";
import React, { useState } from "react";
import {
  AddThemeDTO,
  createThemeSchema,
} from "@/domain/articles/dtos/addTheme.dto";
import { useMutation } from "@tanstack/react-query";
import { queryClient } from "@/infrastructure/utils/queryProvider";
import { articlesKeys } from "../_core/queries/keys";
import { deleteTheme } from "../_core/queries/queries";
import ImageInput from "@/components/inputs/imageInput";

interface AddThemeSectionProps {
  themes: Theme[] | undefined;
  isQueryLoading: boolean;
  handleAddThemeModalOpen: () => void;
  handleEditThemeModalOpen: () => void;
  onThemeClick: (theme: Theme) => void;
  onThemeDelete: (
    snackbarMessage?: string,
    snackbarSeverity?: "success" | "error"
  ) => void;
}

export default function AddThemeSection({
  themes,
  isQueryLoading,
  handleAddThemeModalOpen,
  handleEditThemeModalOpen,
  onThemeClick,
  onThemeDelete,
}: AddThemeSectionProps) {
  const t = useTranslations("dashboard.articles");
  const [currentThemeId, setCurrentThemeId] = useState<string | null>(null);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (
    event: React.MouseEvent<HTMLButtonElement>,
    theme: Theme
  ) => {
    setAnchorEl(event.currentTarget);
    setCurrentThemeId(theme.getId());
    onThemeClick(theme);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const deletThemeMutation = useMutation({
    mutationFn: async () => {
      await deleteTheme(currentThemeId ?? "");
    },

    onError: (error) => {
      handleClose();
      onThemeDelete(error.message, "error");
    },

    onSuccess: () => {
      handleClose();
      onThemeDelete(t("themes.snackbar.successDelete"), "success");
      queryClient.invalidateQueries({
        queryKey: articlesKeys.allThemes().queryKey,
      });
    },
  });

  return (
    <>
      <div className="border-2 border-gray-300 basis-1/4 overflow-hidden">
        <div
          className="hover:bg-[#b3a6f066] hover:cursor-pointer"
          onClick={handleAddThemeModalOpen}
        >
          <div className="flex py-1 px-4 gap-2">
            <AddIcon className="text-[#4a27d4]" />
            <div className="text-[#4a27d4]">{t("themes.add")}</div>
          </div>
        </div>
        <div className="flex flex-col min-h-0 h-full overflow-hidden overflow-y-auto ">
          {isQueryLoading ? (
            <div className="flex justify-center">
              <CircularProgress color="inherit" />
            </div>
          ) : (
            themes?.map((theme) => {
              return (
                <div
                  className={`flex justify-between items-center hover:bg-slate-100 hover:cursor-pointer py-1 px-4 group ${
                    currentThemeId === theme.getId() && "bg-slate-200"
                  }`}
                  key={theme.getId()}
                >
                  <div
                    className="grow"
                    onClick={() => {
                      setCurrentThemeId(() => {
                        return theme.getId();
                      });
                      onThemeClick(theme);
                    }}
                  >
                    {theme.getName()}
                  </div>
                  <div className="invisible group-hover:visible">
                    <IconButton
                      size="small"
                      onClick={(e) => {
                        handleClick(e, theme);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
      <Menu
        id="options-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
      >
        <MenuItem
          onClick={() => {
            handleClose();
            handleEditThemeModalOpen();
          }}
        >
          {t("themes.modal.actions.edit")}
        </MenuItem>
        <MenuItem
          onClick={() => {
            deletThemeMutation.mutate();
          }}
        >
          {t("themes.modal.actions.delete")}
        </MenuItem>
      </Menu>
    </>
  );
}

interface AddThemeModalProps {
  open: boolean;
  onClose: () => void;
  createTheme: (data: AddThemeDTO) => void;
}

export function AddThemeModal({
  open,
  onClose,
  createTheme,
}: AddThemeModalProps) {
  const t = useTranslations("dashboard.articles");

  const form = useForm<AddThemeDTO>({
    resolver: zodResolver(createThemeSchema),
  });

  const { register, handleSubmit, clearErrors, reset, formState, setValue } =
    form;

  const onSubmit = (data: AddThemeDTO) => {
    createTheme(data);
    onClose();
    reset();
  };

  const handleOnClose = () => {
    onClose();
    reset();
    clearErrors();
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
      <DialogTitle>{t("themes.modal.title")}</DialogTitle>
      <DialogContent>
        <ImageInput
          label={t("themes.portrait.label")}
          register={register("imageFile")}
          fieldError={formState.errors.imageFile}
          setValue={setValue<"imageFile">}
          resetField={form.resetField<"imageFile">}
        />
        <TextField
          label={t("themes.modal.theme")}
          size="small"
          margin="dense"
          fullWidth
          {...register("name")}
          error={!!formState.errors.name}
          helperText={formState.errors.name?.message}
        />
        <TextField
          label={"Descripción"}
          size="small"
          margin="dense"
          minRows={2}
          multiline
          fullWidth
          {...register("description")}
          error={!!formState.errors.description}
          helperText={formState.errors.description?.message}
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
          {t("themes.modal.actions.cancel")}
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
          {t("themes.modal.actions.add")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
