import {
  Alert,
  Button,
  Chip,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Drawer,
  IconButton,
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
import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { administratorKeys } from "../_core/queries/keys";
import {
  createAdministrator,
  editAdministrator,
  getAllAdministrators,
  resetAdministratorPassword,
} from "../_core/queries/queries";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AddAdministratorDTO,
  createAdministratorSchema,
} from "@/domain/admin/dtos/addAdministrator.dto";
import CloseIcon from "@mui/icons-material/Close";
import { queryClient } from "@/infrastructure/utils/queryProvider";
import { Administrator } from "@/domain/admin/models/administrator";
import { EditAdministratorDTO } from "@/domain/admin/dtos/editAdministrator.dto";
import { useTranslations } from "next-intl";
import EmptyAdministrators from "@/components/images/emptyAdministratorsImage";

export default function AdministratorsTab() {
  const t = useTranslations("dashboard.admin");
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentAdministrator, setCurrentAdministrator] =
    useState<Administrator | null>(null);
  const [isSnackbarOpen, setSnackBarOpen] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (
    event: React.MouseEvent<HTMLButtonElement> | null,
    newPage: number
  ) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const shouldEdit = currentAdministrator !== null;

  const administratorsQuery = useQuery({
    queryKey: administratorKeys.all().queryKey,
    queryFn: async () => {
      return await getAllAdministrators();
    },
  });

  const handleDrawerOpen = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  return (
    <>
      <div className="flex flex-col min-w-full min-h-0 max-h-full h-full">
        <div className="flex justify-between">
          <div></div>
          <div>
            <Button
              variant="contained"
              size="small"
              style={{
                // backgroundColor: "#6547da",
                textTransform: "none",
              }}
              onClick={handleDrawerOpen}
            >
              {t("admins.add")}
            </Button>
          </div>
        </div>
        <div className="flex grow pt-2">
          {administratorsQuery.isLoading ? (
            <div className="flex justify-center items-center w'full">
              <CircularProgress />
            </div>
          ) : (administratorsQuery.data ?? []).length === 0 ? (
            <>
              <div className="flex flex-col grow items-center justify-center">
                <div>
                  <EmptyAdministrators width={220} height={220} />
                </div>
                <div className=" pt-4 max-w-96 text-center text-md">
                  {"No se encuentran administradores registrados"}
                </div>
              </div>
            </>
          ) : (
            <TableContainer
              component={Paper}
              elevation={0}
              sx={{ width: "100%" }}
            >
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <p className="font-bold">{t("admins.table.name")}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-bold">{t("admins.table.email")}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-bold">{t("admins.table.status")}</p>
                    </TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(rowsPerPage > 0
                    ? (administratorsQuery.data ?? []).slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                    : administratorsQuery.data ?? []
                  ).map((administrator) => {
                    return (
                      <TableRow key={administrator.getId()}>
                        <TableCell>{administrator.getName()}</TableCell>
                        <TableCell>{administrator.getEmail()}</TableCell>
                        <TableCell>
                          <Chip
                            label={
                              administrator.getStatus() ? "Activo" : "Inactivo"
                            }
                            color={
                              administrator.getStatus() ? "primary" : "error"
                            }
                            size="small"
                          />
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="contained"
                            size="small"
                            style={{
                              // backgroundColor: "#6547da",
                              textTransform: "none",
                            }}
                            onClick={() => {
                              setIsDrawerOpen((prev) => !prev);
                              setCurrentAdministrator(() => {
                                return administrator;
                              });
                            }}
                          >
                            {t("admins.edit")}
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </div>
        <TablePagination
          rowsPerPageOptions={[]}
          colSpan={3}
          count={administratorsQuery.data?.length ?? 0}
          rowsPerPage={rowsPerPage}
          page={page}
          component={"div"}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </div>
      <AddEditAdministrator
        open={isDrawerOpen}
        isEdit={shouldEdit}
        administrator={currentAdministrator}
        onClose={(message: string | null) => {
          handleDrawerOpen();
          setCurrentAdministrator(() => null);
          setSuccessMessage(message);
          setSnackBarOpen(message !== null);
        }}
      />
      <Snackbar
        anchorOrigin={{
          vertical: "top",
          horizontal: "center",
        }}
        open={isSnackbarOpen}
        autoHideDuration={6000}
        onClose={() => {
          setSnackBarOpen(false);
        }}
      >
        <Alert severity="success" variant="filled" sx={{ width: "100%" }}>
          {successMessage}
        </Alert>
      </Snackbar>
    </>
  );
}

interface AddEditAdministratorProps {
  open: boolean;
  isEdit?: boolean;
  administrator?: Administrator | null;
  onClose: (message: string | null) => void;
}

function AddEditAdministrator({
  open,
  onClose,
  isEdit,
  administrator,
}: AddEditAdministratorProps) {
  const t = useTranslations("dashboard.admin");
  const [actionError, setActionError] = useState<string | null>(null);
  const shouldEdit = isEdit && administrator;
  const [isResetPasswordDialogOpen, setIsResetPasswordDialogOpen] =
    useState(false);

  const resetPasswordMutation = useMutation({
    mutationFn: async () => {
      await resetAdministratorPassword(administrator?.getId() ?? "");
    },
    onError: (error) => {
      setActionError(error.message);
    },
    onSuccess: () => {
      setIsResetPasswordDialogOpen(false);
      setActionError(null);
    },
  });

  const updateAdministratorMutation = useMutation({
    mutationFn: async (administratorDto: EditAdministratorDTO) => {
      await editAdministrator(administrator?.getId() ?? "", administratorDto);
    },
    onError: (error) => {
      setActionError(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: administratorKeys.all().queryKey,
      });
      onClose(t("admins.drawer.successUpdate"));
    },
  });

  const createAdministratorMutation = useMutation({
    mutationFn: async (administratorDto: AddAdministratorDTO) => {
      await createAdministrator(administratorDto);
    },
    onError: (error) => {
      setActionError(error.message);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: administratorKeys.all().queryKey,
      });
      onClose(t("admins.drawer.successCreate"));
    },
  });

  const form = useForm<AddAdministratorDTO>({
    resolver: zodResolver(createAdministratorSchema),
  });

  const editForm = useForm<EditAdministratorDTO>({
    resolver: zodResolver(createAdministratorSchema),
  });

  const { register, handleSubmit, formState, reset } = isEdit ? editForm : form;

  useEffect(() => {
    if (shouldEdit) {
      const defaultValues = administrator.getFormObject();
      reset(defaultValues);
    }
  }, [administrator, form, reset, shouldEdit]);

  const onSubmit = (data: AddAdministratorDTO | EditAdministratorDTO) => {
    if (shouldEdit) {
      updateAdministratorMutation.mutate(data);
    } else {
      createAdministratorMutation.mutate(data);
    }
  };

  const handleClose = () => {
    reset();
    onClose(null);
  };

  return (
    <>
      <Snackbar
        anchorOrigin={{
          horizontal: "center",
          vertical: "top",
        }}
        open={resetPasswordMutation.isSuccess}
        message={"Se ha enviado un correo para resetear la contraseña"}
        autoHideDuration={2000}
        onClose={() => {
          resetPasswordMutation.reset();
        }}
      />
      <Drawer
        slotProps={{ paper: { sx: { width: "30%" } } }}
        component={"form"}
        onSubmit={handleSubmit(onSubmit)}
        anchor="right"
        open={open}
        onClose={handleClose}
      >
        <div className="flex flex-col p-4">
          <div className="flex justify-between items-center">
            <span>
              {shouldEdit ? t("admins.drawer.edit") : t("admins.drawer.edit")}
            </span>
            <IconButton onClick={handleClose}>
              <CloseIcon />
            </IconButton>
          </div>
          <div className="flex flex-col gap-2">
            <TextField
              size="small"
              label={t("admins.drawer.name")}
              margin="dense"
              fullWidth
              error={!!formState.errors.name}
              helperText={formState.errors.name?.message}
              slotProps={{
                htmlInput: {
                  maxLength: 100,
                },
              }}
              {...register("name")}
            />
            <TextField
              size="small"
              label={t("admins.drawer.email")}
              margin="dense"
              fullWidth
              error={!!formState.errors.email}
              helperText={formState.errors.email?.message}
              slotProps={{
                htmlInput: {
                  maxLength: 100,
                },
              }}
              {...register("email")}
            />
            {shouldEdit && (
              <Button
                variant="outlined"
                color="warning"
                size="small"
                style={{
                  // backgroundColor: "#6547da",
                  textTransform: "none",
                }}
                onClick={() => setIsResetPasswordDialogOpen(true)}
              >
                Resetear contraseña
              </Button>
            )}
            <Button
              type="submit"
              variant="contained"
              fullWidth
              style={{
                // backgroundColor: "#6547da",
                textTransform: "none",
              }}
              disabled={shouldEdit ? !formState.isDirty : false}
            >
              {shouldEdit
                ? t("admins.drawer.button.update")
                : t("admins.drawer.button.add")}
            </Button>
            <div className={`pt-4 ${actionError ? "visible" : "hidden"}`}>
              <Alert
                severity="error"
                onClose={() => {
                  setActionError(null);
                }}
              >
                {actionError}
              </Alert>
            </div>
          </div>
        </div>
      </Drawer>
      <Dialog
        open={isResetPasswordDialogOpen}
        onClose={() => {
          setIsResetPasswordDialogOpen(false);
        }}
      >
        <DialogTitle>Estas a punto de resetear la contraseña</DialogTitle>
        <DialogContent>
          <p>
            Se enviará un correo al siguiente email:{" "}
            <b>{administrator?.getEmail() ?? ""}</b> para poder resetear la
            contraseña.
          </p>
        </DialogContent>
        <DialogActions>
          <Button
            variant="contained"
            size="small"
            color="error"
            disabled={resetPasswordMutation.isPending}
            style={{
              // backgroundColor: "#6547da",
              textTransform: "none",
            }}
            onClick={() => {
              setIsResetPasswordDialogOpen(false);
            }}
          >
            Cancelar
          </Button>
          <Button
            variant="contained"
            size="small"
            disabled={resetPasswordMutation.isPending}
            style={{
              // backgroundColor: "#6547da",
              textTransform: "none",
            }}
            onClick={() => {
              resetPasswordMutation.mutate();
            }}
          >
            Continuar
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
