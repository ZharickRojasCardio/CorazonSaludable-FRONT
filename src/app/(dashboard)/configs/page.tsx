"use client";

import HeaderSection from "@/components/dashboard/headerSection";
import {
  Alert,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
} from "@mui/material";
import { useMutation, useQuery } from "@tanstack/react-query";
import { systemOptionsKeys } from "./_core/queries/keys";
import { editSystemOption, getSystemOptions } from "./_core/queries/queries";
import { SystemOption } from "@/domain/configs/models/systemOptions";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  EditSystemOptionDTO,
  editSystemOptionSchema,
} from "@/domain/configs/dtos/editSystemOption.dto";
import { queryClient } from "@/infrastructure/utils/queryProvider";
import { useTranslations } from "next-intl";

export default function ConfigsPage() {
  const t = useTranslations("dashboard.systemOptions");
  const [isEditSystemOptionModalOpen, setIsEditSystemOptionModalOpen] =
    useState<boolean>(false);

  const [currentOption, setCurrentOption] = useState<SystemOption | null>(null);
  const [isSnackbarOpen, setIsSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );

  const handleOnCloseEditModal = (
    shouldUpdate: boolean,
    snackbarMessage?: string,
    snackbarSeverity?: "success" | "error"
  ) => {
    if (shouldUpdate) {
      setIsSnackbarOpen(true);
      setSnackbarMessage(snackbarMessage!);
      setSnackbarSeverity(snackbarSeverity!);
    }

    setCurrentOption(null);
    setIsEditSystemOptionModalOpen(false);
  };

  const systemOptionsQuey = useQuery({
    queryKey: systemOptionsKeys.allSystemOptions().queryKey,
    queryFn: async () => {
      return await getSystemOptions();
    },
  });

  return (
    <>
      <HeaderSection title={"Configuración del sistema"} />
      <section className="flex p-4 grow min-h-0">
        <div className="bg-white grow">
          <div className="flex justify-center items-center">
            {systemOptionsQuey.isLoading ? (
              <div className="flex flex-col grow justify-center items-center">
                <CircularProgress />
              </div>
            ) : (
              <Paper sx={{ width: "100%" }} elevation={0}>
                <TableContainer component={Paper} elevation={0}>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>{t("name")}</TableCell>
                        <TableCell>{t("value")}</TableCell>
                        <TableCell>{t("actions")}</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {systemOptionsQuey.data?.map((option) => {
                        return (
                          <TableRow key={option.getId()}>
                            <TableCell>{option.getKey()}</TableCell>
                            <TableCell>{option.getValue()}</TableCell>
                            <TableCell>
                              <Button
                                variant="contained"
                                size="small"
                                onClick={() => {
                                  setIsEditSystemOptionModalOpen(true);
                                  setCurrentOption(option);
                                }}
                                style={{
                                  backgroundColor: "#6547da",
                                  textTransform: "none",
                                }}
                              >
                                {t("edit")}
                              </Button>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
                <TablePagination
                  rowsPerPageOptions={[10]}
                  component="div"
                  count={1}
                  rowsPerPage={10}
                  page={0}
                  onPageChange={() => {}}
                  onRowsPerPageChange={() => {}}
                />
              </Paper>
            )}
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
      <EditSystemOptionModal
        open={isEditSystemOptionModalOpen}
        systemOption={currentOption}
        onClose={handleOnCloseEditModal}
      />
    </>
  );
}

interface EditSystemOptionModalProps {
  open: boolean;
  systemOption: SystemOption | null;
  onClose: (
    shouldUpdate: boolean,
    snackbarMessage?: string,
    snackbarSeverity?: "success" | "error"
  ) => void;
}

function EditSystemOptionModal({
  open,
  systemOption,
  onClose,
}: EditSystemOptionModalProps) {
  const t = useTranslations("dashboard.systemOptions");
  const form = useForm({
    resolver: zodResolver(editSystemOptionSchema),
    defaultValues: systemOption?.getFormObject(),
  });

  useEffect(() => {
    if (systemOption) {
      form.reset(systemOption.getFormObject());
    }
  }, [form, systemOption]);

  const {
    register,
    formState: { isDirty },
    handleSubmit,
  } = form;

  const editSystemOptionMutation = useMutation({
    mutationFn: async (data: EditSystemOptionDTO) => {
      await editSystemOption(systemOption?.getKey() ?? "", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: systemOptionsKeys.allSystemOptions().queryKey,
      });
      onClose(true, t("alert.success"), "success");
    },
  });

  const onSumbit = (data: EditSystemOptionDTO) => {
    editSystemOptionMutation.mutate(data);
  };

  return (
    <Dialog
      open={open}
      maxWidth="md"
      fullWidth
      onClose={onClose}
      slotProps={{
        paper: {
          component: "form",
          onSubmit: handleSubmit(onSumbit),
        },
      }}
    >
      <DialogTitle>{`${t("modal.editTitle")} ${
        systemOption?.getKey() ?? ""
      }`}</DialogTitle>
      <DialogContent>
        <TextField
          label={t("modal.value")}
          size="small"
          margin="dense"
          fullWidth
          {...register("value")}
          helperText={form.formState.errors.value?.message}
          error={!!form.formState.errors.value}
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
          {t("modal.cancel")}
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
          {t("modal.save")}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
