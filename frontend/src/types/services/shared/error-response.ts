export interface ErrorResponse {
  response?: {
    status?: number;
    data?: {
      message?: string;
      errors?: Record<string, any>;
    };
  };
}

export type ServerError = any;
