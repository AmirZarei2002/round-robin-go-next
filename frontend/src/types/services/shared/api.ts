export type Meta = {
  page: number;
  total: number;
  size: number;
  lastPage: number;
  prevPage: number | null;
  nextPage: number | null;
};

type BaseApiResponse = {
  status: number;
  meta: Meta | null;
};

export type ShowApiResponse<T> = BaseApiResponse & {
  data: T;
};

export type IndexApiResponse<T> = BaseApiResponse & {
  data: T[];
};
