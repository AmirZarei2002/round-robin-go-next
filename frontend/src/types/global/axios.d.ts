import type { InternalAxiosRequestConfig } from "axios";

declare module "axios" {
  export interface CustomAxiosRequestConfig extends InternalAxiosRequestConfig {
    baseUrlKey?: keyof typeof baseUrlMap;
    authTokenKey?: "user_token";
  }
}
