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
  FormControl,
  FormHelperText,
  IconButton,
  InputLabel,
  MenuItem,
  Paper,
  Select,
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
import CloseIcon from "@mui/icons-material/Close";
import { useMutation, useQuery } from "@tanstack/react-query";
import { doctorsKeys } from "../_core/queries/keys";
import {
  createDoctor,
  editDoctor,
  getAllDoctors,
  getAllSpecialties,
  resetDoctorPassword,
} from "../_core/queries/queries";
import { Doctor } from "@/domain/admin/models/doctor";
import { useEffect, useState } from "react";
import {
  AddDoctorDTO,
  addDoctorShcema,
} from "@/domain/admin/dtos/addDoctor.dto";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { queryClient } from "@/infrastructure/utils/queryProvider";
import {
  EditDoctorDTO,
  editDoctorSchema,
} from "@/domain/admin/dtos/editDoctor.dto";
import { useTranslations } from "next-intl";
import EmptyDoctors from "@/components/images/emptyDoctorsImage";

export default function DoctorsTab() {
  const t = useTranslations("dashboard.admin");

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [currentDoctor, setCurrentDoctor] = useState<Doctor | null>(null);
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

  const shouldEdit = currentDoctor !== null;

  const doctorsQuery = useQuery({
    queryKey: doctorsKeys.all().queryKey,
    queryFn: async () => {
      return await getAllDoctors();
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
              {t("doctors.add")}
            </Button>
          </div>
        </div>
        <div className="flex grow pt-2">
          {doctorsQuery.isLoading ? (
            <div className="flex justify-center items-center w-full">
              <CircularProgress />
            </div>
          ) : (doctorsQuery.data ?? []).length === 0 ? (
            <>
              <div className="flex flex-col grow items-center justify-center">
                <div>
                  <EmptyDoctors width={220} height={220} />
                </div>
                <div className=" pt-4 max-w-96 text-center text-md">
                  {"No se encuentran doctores registrados"}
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
                      <p className="font-bold">{t("doctors.table.name")}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-bold">{t("doctors.table.email")}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-bold">
                        {t("doctors.table.specialty")}
                      </p>
                    </TableCell>
                    <TableCell>
                      <p className="font-bold">{t("doctors.table.status")}</p>
                    </TableCell>
                    <TableCell></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {(rowsPerPage > 0
                    ? (doctorsQuery.data ?? []).slice(
                        page * rowsPerPage,
                        page * rowsPerPage + rowsPerPage
                      )
                    : doctorsQuery.data ?? []
                  )?.map((doctor) => {
                    return (
                      <TableRow key={doctor.getId()}>
                        <TableCell>{doctor.getName()}</TableCell>
                        <TableCell>{doctor.getEmail()}</TableCell>
                        <TableCell>
                          {t("doctors.specialty", {
                            specialty: doctor.getSpeciality() ?? "",
                          })}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={doctor.getStatus() ? "Activo" : "Inactivo"}
                            color={doctor.getStatus() ? "primary" : "error"}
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
                              handleDrawerOpen();
                              setCurrentDoctor(() => {
                                return doctor;
                              });
                            }}
                          >
                            {t("doctors.edit")}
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
          count={doctorsQuery.data?.length ?? 0}
          rowsPerPage={rowsPerPage}
          page={page}
          component={"div"}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </div>
      <AddEditDoctor
        open={isDrawerOpen}
        isEdit={shouldEdit}
        doctor={currentDoctor}
        onClose={(message: string | null) => {
          handleDrawerOpen();
          setCurrentDoctor(() => null);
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

  interface AddEditDoctorProps {
    open: boolean;
    isEdit?: boolean;
    doctor?: Doctor | null;
    onClose: (message: string | null) => void;
  }

  function AddEditDoctor({
    open,
    onClose,
    isEdit,
    doctor,
  }: AddEditDoctorProps) {
    const t = useTranslations("dashboard.admin.doctors");
    const [actionError, setActionError] = useState<string | null>(null);
    const [isResetPasswordDialogOpen, setIsResetPasswordDialogOpen] =
      useState(false);

    const resetPasswordMutation = useMutation({
      mutationFn: async () => {
        await resetDoctorPassword(doctor?.getId() ?? "");
      },
      onError: (error) => {
        setActionError(error.message);
      },
      onSuccess: () => {
        setIsResetPasswordDialogOpen(false);
        setActionError(null);
      },
    });

    const specialtiesQuery = useQuery({
      queryKey: doctorsKeys.allSpecialties().queryKey,
      queryFn: async () => {
        return await getAllSpecialties();
      },
    });

    const shouldEdit = isEdit && doctor;

    const updateDoctorMutation = useMutation({
      mutationFn: async (doctorDto: EditDoctorDTO) => {
        await editDoctor(doctor?.getId() ?? "", doctorDto);
      },
      onError: (error) => {
        setActionError(error.message);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: doctorsKeys.all().queryKey,
        });
        onClose(t("drawer.successUpdate"));
      },
    });

    const createDoctorMutation = useMutation({
      mutationFn: async (doctorDto: AddDoctorDTO) => {
        await createDoctor(doctorDto);
      },
      onError: (error) => {
        setActionError(error.message);
      },
      onSuccess: () => {
        queryClient.invalidateQueries({
          queryKey: doctorsKeys.all().queryKey,
        });
        onClose(t("drawer.successCreate"));
      },
    });

    const form = useForm<AddDoctorDTO>({
      resolver: zodResolver(addDoctorShcema),
    });

    const editForm = useForm<EditDoctorDTO>({
      resolver: zodResolver(editDoctorSchema),
    });

    const { register, handleSubmit, formState, reset } = isEdit
      ? editForm
      : form;

    useEffect(() => {
      if (shouldEdit) {
        const defaultValues = doctor.getFormObject();
        reset(defaultValues);
      }
    }, [doctor, form, reset, shouldEdit]);

    const onSubmit = (data: AddDoctorDTO | EditDoctorDTO) => {
      if (shouldEdit) {
        updateDoctorMutation.mutate(data);
      } else {
        createDoctorMutation.mutate(data);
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
              <span>{shouldEdit ? t("drawer.edit") : t("drawer.add")}</span>
              <IconButton onClick={handleClose}>
                <CloseIcon />
              </IconButton>
            </div>
            <div className="flex flex-col gap-2">
              <TextField
                size="small"
                label={t("drawer.name")}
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
                label={t("drawer.email")}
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
              <FormControl
                fullWidth
                size="small"
                margin="dense"
                error={!!formState.errors.speciality}
              >
                <InputLabel error={!!formState.errors.speciality}>
                  {t("drawer.specialty")}
                </InputLabel>
                <Select
                  label={t("drawer.specialty")}
                  defaultValue={shouldEdit ? doctor.getSpeciality() : ""}
                  {...register("speciality")}
                  error={!!formState.errors.speciality}
                >
                  {specialtiesQuery.data?.map((specialty, idx) => {
                    return (
                      <MenuItem key={idx + 1} value={specialty}>
                        {t(`specialty`, { specialty })}
                      </MenuItem>
                    );
                  })}
                </Select>
                <FormHelperText error={!!formState.errors.speciality}>
                  {formState.errors.speciality?.message}
                </FormHelperText>
              </FormControl>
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
                  ? t("drawer.button.update")
                  : t("drawer.button.add")}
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
              <b>{doctor?.getEmail() ?? ""}</b> para poder resetear la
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
}
