import { Service } from "@/infrastructure/service";
import { HttpMethod } from "@/infrastructure/utils/httpMethods";
import { ISystemOption } from "./interfaces";
import { SystemOption } from "@/domain/configs/models/systemOptions";
import { EditSystemOptionDTO } from "@/domain/configs/dtos/editSystemOption.dto";

export const getSystemOptions = async (): Promise<SystemOption[]> => {
  const data = await Service.request<ISystemOption[]>({
    method: HttpMethod.GET,
    url: "/system-option",
  });

  return data.map((option) => {
    return new SystemOption(option.id, option.key, option.value);
  });
};

export const editSystemOption = async (
  systemOptionKey: string,
  editSystemOptionDTO: EditSystemOptionDTO
): Promise<void> => {
  return Service.request({
    method: HttpMethod.PUT,
    url: `/system-option`,
    body: {
      key: systemOptionKey,
      value: editSystemOptionDTO.value,
    },
  });
};
