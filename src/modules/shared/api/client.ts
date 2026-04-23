import axios, { AxiosError } from "axios";

const baseURL =
  process.env.EXPO_PUBLIC_API_BASE_URL ?? "https://k8s.mectest.ru/test-app";

const DEV_USER_ID =
  process.env.EXPO_PUBLIC_DEV_USER_ID ?? "550e8400-e29b-41d4-a716-446655440000";

export const apiClient = axios.create({
  baseURL,
  timeout: 15_000,
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${DEV_USER_ID}`,
  },
});

export type ApiEnvelope<T> =
  | { ok: true; data: T }
  | { ok: false; error: { code: string; message: string } };

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

apiClient.interceptors.response.use(
  (res) => {
    const body = res.data as ApiEnvelope<unknown>;
    if (!body.ok) {
      throw new ApiError(body.error.code, body.error.message, res.status);
    }

    res.data = body.data;
    return res;
  },
  (err: AxiosError<ApiEnvelope<unknown>>) => {
    const body = err.response?.data;
    if (body && body.ok === false) {
      throw new ApiError(
        body.error.code,
        body.error.message,
        err.response?.status,
      );
    }
    throw new ApiError(
      err.code ?? "NETWORK_ERROR",
      err.message,
      err.response?.status,
    );
  },
);
