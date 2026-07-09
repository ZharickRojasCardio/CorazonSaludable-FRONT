"use client";

import SideNav from "@/components/dashboard/sideNav";
import {
  ChangePasswordDTO,
  changePasswordSchema,
} from "@/domain/auth/dtos/changePassword.dto";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  TextField,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { useMutation } from "@tanstack/react-query";
import { signOut, useSession } from "next-auth/react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { changePassword } from "./_core/queries";
import { Roles } from "@/domain/auth/enums";
import { useTranslations } from "next-intl";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const session = useSession();

  const needsPassowrdChange =
    session.data?.user.requestChangePassword &&
    session.status === "authenticated";

  return (
    <div className="flex min-h-0">
      {!needsPassowrdChange && (
        <div className="flex-none overflow-hidden">
          <SideNav />
        </div>
      )}

      <main className="grow flex bg-gray-100 max-h-svh min-h-0">
        <div className="grow max-h-full overflow-hidden overflow-y-scroll flex flex-col min-h-0">
          {needsPassowrdChange ? <ChangePasswordDialog /> : children}
        </div>
      </main>
    </div>
  );
}

const ChangePasswordDialog = () => {
  const t = useTranslations("dashboard.changePassword");
  const session = useSession();
  const [isLoading, setIsLoading] = useState(false);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isPasswordConfirmVisible, setIsPasswordConfirmVisible] =
    useState(false);
  const handleShowPassword = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  const handleShowPasswordConfirm = () => {
    setIsPasswordConfirmVisible((prev) => !prev);
  };
  const handleMouseDownPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };
  const handleMouseUpPassword = (
    event: React.MouseEvent<HTMLButtonElement>
  ) => {
    event.preventDefault();
  };

  const updatePasswordMutation = useMutation({
    mutationFn: async (data: ChangePasswordDTO) => {
      await changePassword(
        session.data?.user.id ?? "",
        session.data?.user.rol === Roles.ADMIN,
        data
      );
    },
    onSuccess: () => {
      signOut({
        redirectTo: "/",
        redirect: true,
      });
    },
  });

  const form = useForm<ChangePasswordDTO>({
    resolver: zodResolver(changePasswordSchema),
  });

  const { register, handleSubmit } = form;

  const onSubmit = (data: ChangePasswordDTO) => {
    setIsLoading(true);
    updatePasswordMutation.mutate(data);
    setIsLoading(false);
  };

  return (
    <Dialog
      open={true}
      slotProps={{
        paper: {
          component: "form",
          onSubmit: handleSubmit(onSubmit),
        },
      }}
    >
      <DialogTitle>{t("title")}</DialogTitle>
      <DialogContent>
        <DialogContentText>{t("text")}</DialogContentText>
        <TextField
          type={isPasswordVisible ? "text" : "password"}
          size="small"
          margin="dense"
          fullWidth
          label="Nueva contraseña"
          error={!!form.formState.errors.password}
          helperText={form.formState.errors.password?.message}
          {...register("password")}
          slotProps={{
            input: {
              endAdornment: (
                <>
                  <IconButton
                    onClick={handleShowPassword}
                    onMouseDown={handleMouseDownPassword}
                    onMouseUp={handleMouseUpPassword}
                  >
                    {isPasswordVisible ? (
                      <VisibilityOffIcon fontSize="small" />
                    ) : (
                      <VisibilityIcon fontSize="small" />
                    )}
                  </IconButton>
                </>
              ),
            },
          }}
        />
        <TextField
          type={isPasswordConfirmVisible ? "text" : "password"}
          size="small"
          margin="dense"
          fullWidth
          label="Confirmar nueva contraseña"
          error={!!form.formState.errors.confirmPassword}
          helperText={form.formState.errors.confirmPassword?.message}
          {...register("confirmPassword")}
          slotProps={{
            input: {
              endAdornment: (
                <>
                  <IconButton
                    onClick={handleShowPasswordConfirm}
                    onMouseDown={handleMouseDownPassword}
                    onMouseUp={handleMouseUpPassword}
                  >
                    {isPasswordConfirmVisible ? (
                      <VisibilityOffIcon fontSize="small" />
                    ) : (
                      <VisibilityIcon fontSize="small" />
                    )}
                  </IconButton>
                </>
              ),
            },
          }}
        />
      </DialogContent>
      <DialogActions>
        <Button
          disabled={isLoading}
          variant="contained"
          color="error"
          onClick={() => {
            signOut({
              redirectTo: "/",
              redirect: true,
            });
          }}
        >
          Cerrar Sesión
        </Button>
        <Button type="submit" variant="contained" disabled={isLoading}>
          Guardar
        </Button>
      </DialogActions>
    </Dialog>
  );
};
