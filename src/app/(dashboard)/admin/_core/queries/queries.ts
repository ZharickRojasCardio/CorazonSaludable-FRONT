import { Administrator } from "@/domain/admin/models/administrator";
import { Service } from "@/infrastructure/service";
import { HttpMethod } from "@/infrastructure/utils/httpMethods";
import { IAdministrator, IDoctor } from "./interfaces";
import { AddAdministratorDTO } from "@/domain/admin/dtos/addAdministrator.dto";
import { EditAdministratorDTO } from "@/domain/admin/dtos/editAdministrator.dto";
import { Doctor } from "@/domain/admin/models/doctor";

export const getAllAdministrators = async (): Promise<Administrator[]> => {
  const data = await Service.request<IAdministrator[]>({
    method: HttpMethod.GET,
    url: "/administrator",
  });

  if (data.length === 0) return [];

  return data.map((administrator) => {
    return new Administrator(
      administrator.id,
      administrator.name,
      administrator.email,
      administrator.status
    );
  });
};

export const createAdministrator = async (
  dto: AddAdministratorDTO
): Promise<void> => {
  await Service.request<void>({
    method: HttpMethod.POST,
    url: "/administrator",
    body: {
      password: dto.email.split("@")[0],
      ...dto,
    },
  });
};

export const editAdministrator = async (
  id: string,
  dto: EditAdministratorDTO
) => {
  await Service.request<void>({
    method: HttpMethod.PUT,
    url: `/administrator`,
    body: {
      id,
      ...dto,
    },
  });
};

export const getAllDoctors = async (): Promise<Doctor[]> => {
  const data = await Service.request<IDoctor[]>({
    method: HttpMethod.GET,
    url: "/doctor",
  });

  if (data.length === 0) return [];

  return data.map((doctor) => {
    return new Doctor(
      doctor.id,
      doctor.name,
      doctor.email,
      doctor.speciality,
      doctor.status
    );
  });
};

export const getAllSpecialties = async (): Promise<string[]> => {
  const data = await Service.request<string[]>({
    method: HttpMethod.GET,
    url: "/doctor/specialities",
  });

  return data;
};

export const createDoctor = async (dto: AddAdministratorDTO): Promise<void> => {
  await Service.request<void>({
    method: HttpMethod.POST,
    url: "/doctor",
    body: {
      password: dto.email.split("@")[0],
      ...dto,
    },
  });
};

export const editDoctor = async (id: string, dto: EditAdministratorDTO) => {
  await Service.request<void>({
    method: HttpMethod.PUT,
    url: `/doctor`,
    body: {
      id,
      ...dto,
    },
  });
};

export const resetDoctorPassword = async (id: string): Promise<void> => {
  await Service.request<void>({
    method: HttpMethod.POST,
    url: `/doctor/reset-password`,
    body: {
      id,
    },
  });
};

export const resetAdministratorPassword = async (id: string): Promise<void> => {
  await Service.request<void>({
    method: HttpMethod.POST,
    url: `/administrator/reset-password`,
    body: {
      id,
    },
  });
};
