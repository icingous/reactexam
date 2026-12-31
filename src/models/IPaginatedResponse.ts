import type { IPaginated } from "./IPaginated";

export interface IPaginatedResponse<T> extends IPaginated {
  results: T[];
}
