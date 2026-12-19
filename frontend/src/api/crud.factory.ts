import type { AxiosRequestConfig } from "axios";
import { z, type ZodType } from "zod";
import { api } from "./axios";

export type CrudService<
  TEntity,
  TCreate,
  TUpdate,
  TId extends string | number = number,
> = {
  getAll: (config?: AxiosRequestConfig) => Promise<TEntity[]>;
  getById: (id: TId, config?: AxiosRequestConfig) => Promise<TEntity>;
  create: (payload: TCreate, config?: AxiosRequestConfig) => Promise<TEntity>;
  update: (id: TId, payload: TUpdate, config?: AxiosRequestConfig) => Promise<TEntity>;
  delete: (id: TId, config?: AxiosRequestConfig) => Promise<void>;
};

type CrudSchemas<TEntity> = {
  item: ZodType<TEntity>;
  list?: ZodType<TEntity[]>;
};

/**
 * Builds a typed REST client for a single resource.
 *
 * It is intentionally independent of auth/todo business logic: callers pass
 * the resource path and Zod schemas, and get standard CRUD methods back.
 */
export function createCrudService<TEntity, TCreate, TUpdate, TId extends string | number = number>(
  resourcePath: string,
  schemas: CrudSchemas<TEntity>,
): CrudService<TEntity, TCreate, TUpdate, TId> {
  const basePath = resourcePath.endsWith("/") ? resourcePath.slice(0, -1) : resourcePath;

  return {
    async getAll(config) {
      const response = await api.get(basePath, config);
      const parser = schemas.list ?? z.array(schemas.item);
      return parser.parse(response.data);
    },

    async getById(id, config) {
      const response = await api.get(`${basePath}/${id}`, config);
      return schemas.item.parse(response.data);
    },

    async create(payload, config) {
      const response = await api.post(basePath, payload, config);
      return schemas.item.parse(response.data);
    },

    async update(id, payload, config) {
      const response = await api.patch(`${basePath}/${id}`, payload, config);
      return schemas.item.parse(response.data);
    },

    async delete(id, config) {
      await api.delete(`${basePath}/${id}`, config);
    },
  };
}
