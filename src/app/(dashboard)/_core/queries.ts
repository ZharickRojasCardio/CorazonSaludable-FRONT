import { ChangePasswordDTO } from "@/domain/auth/dtos/changePassword.dto";
import { Service } from "@/infrastructure/service";
import { HttpMethod } from "@/infrastructure/utils/httpMethods";

export const changePassword = async (
  userId: string,
  isAdmin: boolean,
  data: ChangePasswordDTO
) => {
  await Service.request({
    method: HttpMethod.POST,
    url: isAdmin ? "/administrator/update-password" : "/doctor/update-password",
    body: {
      id: userId,
      newPassword: data.password,
    },
  });
};
