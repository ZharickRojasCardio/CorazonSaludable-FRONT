import {
  EditThemeDTO,
  editThemeSchema,
} from "@/domain/articles/dtos/editTheme.dto";
import { Theme } from "@/domain/articles/models/theme";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  TextField,
} from "@mui/material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { editTheme, getThemeImage } from "../_core/queries/queries";
import { queryClient } from "@/infrastructure/utils/queryProvider";
import { articlesKeys } from "../_core/queries/keys";
import { useTranslations } from "next-intl";
import ImageInput from "@/components/inputs/imageInput";

interface EditThemeModalProps {
  theme: Theme | null;
  defaultValues: Partial<EditThemeDTO> | undefined;
  open: boolean;
  onClose: (
    shouldUpdateDetail: boolean,
    snackbarMessage?: string,
    snackbarSeverity?: "success" | "error"
  ) => void;
}

export default function EditThemeModal({
  theme,
  open,
  defaultValues,
  onClose,
}: EditThemeModalProps) {
  const t = useTranslations("dashboard.articles.themes");

  const imageQuery = useQuery({
    queryKey: ["image", theme?.getId()],
    queryFn: async () => {
      return await getThemeImage(theme?.getId() ?? "");
    },
    enabled: theme?.getId() !== undefined,
  });

  const form = useForm<EditThemeDTO>({
    resolver: zodResolver(editThemeSchema),
    defaultValues: defaultValues ?? undefined,
  });

  useEffect(() => {
    if (defaultValues) {
      form.reset(defaultValues);
    }
  }, [defaultValues, form]);

  const editThemeMutation = useMutation({
    mutationFn: async (editThemeDto: EditThemeDTO) => {
      await editTheme(theme?.getId() ?? "", editThemeDto);
    },
    onError: (error) => {
      onClose(false, error.message, "error");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: articlesKeys.allThemes().queryKey,
      });
      queryClient.invalidateQueries({
        queryKey: ["image", theme?.getId()],
      });
      onClose(true, t("snackbar.successUpdate"), "success");
    },
  });

  const { register, formState, handleSubmit, setValue, resetField } = form;

  const onSubmit = (data: EditThemeDTO) => {
    editThemeMutation.mutate(data);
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
          <span className="font-bold">{t("modal.titleEdit")}</span>
          <span>{theme?.getName()}</span>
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
          <TextField
            label={t("modal.theme")}
            size="small"
            margin="dense"
            fullWidth
            {...register("name")}
            error={!!formState.errors.name}
            helperText={formState.errors.name?.message}
          />
          <TextField
            label={t("modal.description")}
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
            type="submit"
            disabled={!formState.isDirty}
            style={{
              backgroundColor: "#6547da",
              textTransform: "none",
            }}
          >
            {t("modal.actions.save")}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
