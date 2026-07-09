/* eslint-disable @typescript-eslint/no-explicit-any */
import PanoramaIcon from "@mui/icons-material/Panorama";
import ErrorIcon from "@mui/icons-material/Error";
import { Alert, IconButton } from "@mui/material";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useEffect, useState } from "react";
import CloseIcon from "@mui/icons-material/Close";
import {
  FieldError,
  FieldErrorsImpl,
  Merge,
  UseFormRegisterReturn,
  UseFormResetField,
  UseFormSetValue,
} from "react-hook-form";
import { ACCEPTED_IMAGE_TYPES } from "@/domain/articles/dtos/addTheme.dto";

interface ImageInputProps {
  label: string;
  register: UseFormRegisterReturn<"imageFile">;
  fieldError: FieldError | Merge<FieldError, FieldErrorsImpl<any>> | undefined;
  setValue: UseFormSetValue<{
    imageFile: File;
  }>;
  defaultValue?: File;
  resetField: UseFormResetField<{
    imageFile: File;
  }>;
  onImageSelected?: (file: File) => void;
}

export default function ImageInput({
  label,
  register,
  fieldError,
  setValue,
  defaultValue,
  resetField,
  onImageSelected,
}: ImageInputProps) {
  const t = useTranslations("inputs.imageInput");
  const [file, setFile] = useState<File | null>(null);
  const [defaultImage, setDefaultImage] = useState<File | undefined>(
    defaultValue
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (defaultValue) {
      setDefaultImage(defaultValue);
      setValue("imageFile", defaultValue);
    }
  }, [defaultValue, setValue]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFile = e.target.files[0];
      if (!ACCEPTED_IMAGE_TYPES.includes(selectedFile.type)) {
        setErrorMessage(
          `Por favor incluir un archivo soportado. ${ACCEPTED_IMAGE_TYPES.join(
            ", "
          )}`
        );
        return;
      }
      setErrorMessage(null);
      setFile(e.target.files[0]);
      setValue("imageFile", e.target.files[0], { shouldDirty: true });
      onImageSelected?.(e.target.files[0]);
    }
  };

  const removeSelectedFile = () => {
    setFile(null);
    setDefaultImage(undefined);
    resetField("imageFile");
  };

  return (
    <div className="col-span-full min-w-full">
      {errorMessage && (
        <Alert icon={<ErrorIcon fontSize="inherit" />} severity="error">
          {errorMessage}
        </Alert>
      )}

      <label
        htmlFor="cover-photo"
        className="block text-sm/6 font-medium text-gray-900"
      >
        {label}
      </label>
      <div
        className={`mt-2 flex justify-center rounded-lg border border-dashed ${
          fieldError ? "border-red-500" : "border-gray-900/25"
        }  px-6 py-10`}
      >
        {file || defaultImage ? (
          <div className="flex flex-col">
            <div className="flex grow justify-end">
              <IconButton onClick={removeSelectedFile}>
                <CloseIcon />
              </IconButton>
            </div>
            <Image
              className="w-auto h-auto"
              alt="preview"
              src={
                file
                  ? URL.createObjectURL(file)
                  : URL.createObjectURL(defaultImage!)
              }
              width={200}
              height={200}
            />
            <p className="text-red-500 text-xs/5">
              {fieldError?.message?.toString()}
            </p>
          </div>
        ) : (
          <div className="text-center">
            <PanoramaIcon
              aria-hidden="true"
              className="mx-auto size-12 text-gray-300"
            />
            <div className="mt-4 flex text-sm/6 text-gray-600">
              <label
                htmlFor="file-upload"
                className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 focus-within:ring-2 focus-within:ring-indigo-600 focus-within:ring-offset-2 focus-within:outline-hidden hover:text-indigo-500"
              >
                <span>{t("action")}</span>
                <input
                  {...register}
                  id="file-upload"
                  name="file-upload"
                  type="file"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>
              <p className="pl-1">{t("dragAndDrop")}</p>
            </div>
            <p className="text-xs/5 text-gray-600">{t("formats")}</p>
            {fieldError && (
              <p className="text-red-500 text-xs/5">
                {fieldError?.message?.toString()}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
