import axios, { ResponseType } from "axios";
import { axiosInstance } from "./utils/axiosConfig";
import { HttpMethod } from "./utils/httpMethods";
import { getSession } from "next-auth/react";

export interface RequestProps {
  url: string;
  method: HttpMethod;
  body?: unknown | undefined;
  headers?: Record<string, string> | undefined;
  responseType?: ResponseType;
}

export class Service {
  static async request<T>({
    url,
    method,
    body,
    headers,
    responseType,
  }: RequestProps): Promise<T> {
    try {
      const session = await getSession();
      const response = await axiosInstance({
        url,
        method,
        data: body,
        responseType: responseType ?? "json",
        headers: {
          ...headers,
          Authorization: `Bearer ${session?.user.token}`,
          "x-allowed-origin": "web",
        },
      });

      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.data.message) {
          throw new Error(error.response?.data.message);
        }
      }
      throw new Error("Data could not be fetched.");
    }
  }
}
