"use client";

import { useDebounce } from "@uidotdev/usehooks";
import {
  Autocomplete,
  CircularProgress,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from "@mui/material";
import { useTranslations } from "next-intl";
import HeaderSection from "@/components/dashboard/headerSection";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { patientsKeys } from "./core/keys";
import { listPatientsById } from "./core/queries";
import { IPatientByDoctor } from "./core/interfaces";
import BasicInfoSection from "./_sections/BasicInfoSection";
import ChartsGrid from "./_sections/ChartsGrid";
import { statisticsKeys } from "../statistics/core/queries/keys";
import { getAvailableYears } from "../statistics/core/queries/queries";

export default function PatientPage() {
  const t = useTranslations("dashboard.patients");

  const [userId, setUserId] = useState<string>("");
  const [currentPatient, setCurrentPatient] = useState<IPatientByDoctor | null>(
    null
  );
  const debounceSearchUserId = useDebounce(userId, 1000);

  const patientsListQuery = useQuery({
    queryKey: patientsKeys.patientsListById(debounceSearchUserId).queryKey,
    queryFn: async () => {
      return await listPatientsById(debounceSearchUserId);
    },
    enabled: !!debounceSearchUserId,
  });

  const availableYearsQuery = useQuery({
    queryKey: statisticsKeys.availableYears().queryKey,
    queryFn: async () => {
      return await getAvailableYears();
    },
  });

  return (
    <>
      <HeaderSection title={t("label")} />
      <section className="p-4 pb-0">
        <div className="flex justify-center items-center h-[4.6rem] bg-white">
          <Autocomplete
            noOptionsText={t("noOptions")}
            value={currentPatient}
            loading={patientsListQuery.isLoading}
            loadingText={
              <div className="flex justify-center items-center">
                <CircularProgress />
              </div>
            }
            onChange={(_, newValue: IPatientByDoctor | null) => {
              setCurrentPatient(newValue);
            }}
            options={patientsListQuery.data?.items ?? []}
            getOptionLabel={(option) => {
              if (typeof option === "string") {
                return option;
              }

              if (typeof option === "object") {
                return `${option.patient.name} - ${option.patient.dni}`;
              }

              return "";
            }}
            size="small"
            inputValue={userId}
            onInputChange={(_, newInputValue) => {
              setUserId(newInputValue);
            }}
            sx={{ width: 500 }}
            renderInput={(params) => (
              <TextField {...params} label="Buscar paciente" />
            )}
          />
        </div>
      </section>
      <div className="p-4 pt-0 flex flex-col grow">
        <BasicInfoSection currentPatient={currentPatient} />
        <section className="bg-white mt-4 hidden">
          <div className="p-4">
            <div>{t("filters.label")}</div>
            <div className="flex gap-2 pt-4">
              <div className="grow">
                <FormControl fullWidth size="small" variant="outlined">
                  <InputLabel key={"yearsFilter"}>
                    {t("filters.years")}
                  </InputLabel>
                  <Select 
                    label={"Filtar por años"}
                    disabled={availableYearsQuery.isLoading}
                  >
                    {availableYearsQuery.data?.map((year) => (
                      <MenuItem key={year} value={year.toString()}>
                        {year}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </div>
              <div className="grow">
                <FormControl fullWidth size="small">
                  <InputLabel>{t("filters.months")}</InputLabel>
                  <Select label={"Filtar por mes"}>
                    <MenuItem>Enero</MenuItem>
                    <MenuItem>Febrero</MenuItem>
                    <MenuItem>Marzo</MenuItem>
                    <MenuItem>Abril</MenuItem>
                    <MenuItem>Mayo</MenuItem>
                    <MenuItem>Junio</MenuItem>
                    <MenuItem>Julio</MenuItem>
                    <MenuItem>Agosto</MenuItem>
                    <MenuItem>Septiembre</MenuItem>
                    <MenuItem>Octubre</MenuItem>
                    <MenuItem>Noviembre</MenuItem>
                    <MenuItem>Diciembre</MenuItem>
                  </Select>
                </FormControl>
              </div>
            </div>
          </div>
        </section>
        {<ChartsGrid currentPatient={currentPatient} />}
      </div>
    </>
  );
}

