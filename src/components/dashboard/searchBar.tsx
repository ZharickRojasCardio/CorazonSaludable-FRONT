"use client";

import {
  Autocomplete,
  AutocompleteRenderInputParams,
  TextField,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import React from "react";
import { IPatientByDoctor } from "@/app/(dashboard)/patients/core/interfaces";

export interface SearchBarProps {
  options: IPatientByDoctor[];
  label?: string;
  value: IPatientByDoctor | null;
  onValueChange: (newValue: IPatientByDoctor | null) => void;
  handleChange: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

export default function SearchBar({
  options,
  value,
  onValueChange,
}: SearchBarProps) {
  const [inputValue, setInputValue] = React.useState("");
  return (
    <Autocomplete
      value={value}
      onChange={(_, newValue) => {
        onValueChange(newValue);
      }}
      inputValue={inputValue}
      onInputChange={(_, newInputValue) => {
        setInputValue(newInputValue);
      }}
      fullWidth
      disablePortal
      options={options}
      getOptionLabel={(option) => {
        if (typeof option === "string") {
          return option;
        }

        if (typeof option === "object") {
          return `${option.patient.name} - ${option.patient.dni}`;
        }

        return "";
      }}
      renderOption={(_, option) => {
        return (
          <div
            className="p-2"
            key={option.id}
          >{`${option.patient.name} - ${option.patient.dni}`}</div>
        );
      }}
      size="small"
      sx={{ width: 300 }}
      renderInput={(params) => {
        return <SearchBarResult params={params} />;
      }}
    />
  );
}

interface SearchBarResultProps {
  params: AutocompleteRenderInputParams;
}

function SearchBarResult({ params }: SearchBarResultProps) {
  return (
    <TextField
      {...params}
      style={{
        textTransform: "uppercase",
      }}
      slotProps={{
        input: {
          ...params.InputProps,
          startAdornment: (
            <React.Fragment>
              <SearchIcon fontSize={"small"} />
              {params.InputProps.startAdornment}
            </React.Fragment>
          ),
        },
      }}
    />
  );
}
