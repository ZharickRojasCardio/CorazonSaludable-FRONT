"use client";

import {
  Alert,
  Button,
  CircularProgress,
  IconButton,
  TextField,
} from "@mui/material";
import { useTranslations } from "next-intl";
import React, { useEffect, useState } from "react";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { signIn, useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { SignInDTO, signInSchema } from "@/domain/auth/dtos/signIn.dto";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { Roles } from "@/domain/auth/enums";
import CardioImage from "@/components/images/cardioImage";
import LogoImage from "@/components/images/logoImage";
import LogosLoginImage from "@/components/images/logosLoginImage";


export default function Home() {
  const t = useTranslations("login");
  const session = useSession();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isSignInError, setIsSignInError] = useState(false);
  const [signInErrorMessage, setSignInErrorMessage] = useState<string | null>(
    null
  );

  useEffect(() => {
    if (session.status === "authenticated") {
      const isAdmin = session.data?.user.rol === Roles.ADMIN;
      const url = isAdmin ? "/admin" : "/patients";
      router.replace(url);
    }
  }, [router, session.data?.user.rol, session.status]);

  const form = useForm<SignInDTO>({
    resolver: zodResolver(signInSchema),
  });

  const { register, handleSubmit } = form;

  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleShowPassword = () => {
    setIsPasswordVisible((prev) => !prev);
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

  const handleSignIn = async (data: SignInDTO) => {
    setIsLoading(true);

    const res = await signIn("credentials", {
      email: data.email,
      password: data.password,
      redirect: false,
    });

    if (res?.code) {
      setIsSignInError(true);
      setSignInErrorMessage(res.code ?? "");
      setIsLoading(false);
    }
  };

  return (
    <div className="flex w-svw h-screen bg-white">
      <div className="basis-2/5 flex flex-col items-center gap-3 w-full">
        <div className="pl-4 pt-6 flex items-center  ">
          <LogoImage width={64} height={64} />
          <div className="pl-4 text-3xl font-bold text-indigo-800">
            {t("title")}
          </div>
        </div>
        <div className="flex grow flex-col items-center justify-center">
          <div className="py-8 px-4 flex flex-col min-h-[520px] max-h-[520px] min-w-96 max-w-96 ring-1 ring-[#6547da] shadow-xl rounded-md bg-white">
            <form
              className="flex flex-col grow"
              onSubmit={handleSubmit(handleSignIn)}
            >
              <div className="grow flex flex-col">
                <div className="flex items-start justify-center">
                  <CardioImage
                    className="inline-block"
                    width={250}
                    height={250}
                  />
                </div>
                <div className="grow flex flex-col justify-center gap-5">
                  <TextField
                    fullWidth
                    label={t("email")}
                    type="email"
                    size="small"
                    error={!!form.formState.errors.email}
                    helperText={form.formState.errors.email?.message}
                    slotProps={{
                      htmlInput: {
                        maxLength: 60,
                      },
                    }}
                    {...register("email")}
                  />
                  <TextField
                    fullWidth
                    label={t("password")}
                    size="small"
                    type={isPasswordVisible ? "text" : "password"}
                    error={!!form.formState.errors.password}
                    helperText={form.formState.errors.password?.message}
                    {...register("password")}
                    slotProps={{
                      htmlInput: {
                        maxLength: 100,
                      },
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
                  {isSignInError && (
                    <Alert
                      severity="error"
                      onClose={() => {
                        setIsSignInError(false);
                      }}
                    >
                      {signInErrorMessage}
                    </Alert>
                  )}
                </div>
                <div className="grow flex flex-col justify-center">
                  <Button
                    fullWidth
                    variant="contained"
                    type="submit"
                    disabled={isLoading}
                    style={{
                      textTransform: "none",
                    }}
                  >
                    <div className="min-h-6">
                      {isLoading ? (
                        <CircularProgress
                          size={24}
                          sx={{ position: "absolute" }}
                        />
                      ) : (
                        t("login")
                      )}
                    </div>
                  </Button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="relative basis-3/5 bg-[url('/cardio.jpg')] bg-no-repeat bg-cover bg-center">
        <div className="absolute bottom-4 right-4 w-[500px]">
          <LogosLoginImage width={200} height={80} />
        </div>
      </div>
    </div>
  );
}

