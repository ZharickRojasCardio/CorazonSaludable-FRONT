import { createQueryKeys } from "@lukemorales/query-key-factory";

export const administratorKeys = createQueryKeys("administrators", {
  all: () => ["administrators"],
});

export const doctorsKeys = createQueryKeys("doctors", {
  all: () => ["doctors"],
  allSpecialties: () => ["specialties"],
});
