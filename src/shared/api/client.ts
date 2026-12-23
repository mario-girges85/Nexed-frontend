import { createHttpClient } from "./httpClient.ts";

export const httpClient = createHttpClient({
  getBaseUrl: () => import.meta.env.VITE_API_BASE_URL,
});
