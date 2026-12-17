import type { CoreClient } from "../../client";
import { trackAffiliateClick } from "./http/click";
import { deleteAffiliate } from "./http/delete";
import { getAffiliates } from "./http/get";
import { createAffiliate } from "./http/post";
import { updateAffiliate } from "./http/put";

/**
 * Status válidos para um afiliado.
 */
export type AffiliateStatus = "ativo" | "inativo";

/**
 * Tipos de regras de comissão suportados pela API.
 */
export type AffiliateCommissionRuleType =
  "DEFAULT" | "PRODUCT" | "CATEGORY" | "COUPON";

/**
 * Regra de comissão de um afiliado.
 *
 * - Regras do tipo `"DEFAULT"` não aceitam `targetId`.
 * - Regras dos tipos `"PRODUCT"`, `"CATEGORY"` e `"COUPON"` exigem `targetId`.
 */
export type AffiliateCommissionRule =
  | {
      type: "DEFAULT";
      targetId?: never;
      commission: number;
      position: number;
    }
  | {
      type: Exclude<AffiliateCommissionRuleType, "DEFAULT">;
      targetId: string;
      commission: number;
      position: number;
    };

/**
 * Resumo estatístico retornado quando `statistics=true`.
 */
export type AffiliateStatistics = {
  revenue: number;
  sales: number;
  clicks: number;
};

/**
 * Ponto diário de série temporal nas métricas de afiliado.
 */
export type AffiliateMetricPoint = {
  date: string;
  total: number;
};

/**
 * Série agregada de métricas de afiliado.
 */
export type AffiliateMetricSeries = {
  totalCount: number;
  totalValue: number;
  graph: AffiliateMetricPoint[];
};

/**
 * Métricas detalhadas de comissões e receita retornadas quando `statistics=true`.
 */
export type AffiliateMetrics = {
  commissions: AffiliateMetricSeries;
  affiliateRevenue: AffiliateMetricSeries;
};

/**
 * Modelo de afiliado retornado pela API da caBRAPI.
 */
export type Affiliate = {
  id: string;
  name: string;
  email: string | null;
  code: string;
  image: string | null;
  status: AffiliateStatus;
  pausedAt: string | null;
  commissionRules: AffiliateCommissionRule[] | null;
  metadata: Record<string, unknown> | null;
  storeId: string;
  createdAt: string;
  updatedAt: string;
  statistics?: AffiliateStatistics;
  metrics?: AffiliateMetrics;
};

/**
 * Metadados de paginação retornados na listagem de afiliados (offset ou cursor).
 */
export type AffiliatePagination = {
  limit: number;
  nextCursor: string | null;
  hasMore: boolean;
  page?: number;
  total?: number;
  totalPages?: number;
};

/**
 * Filtros comuns de consulta para `GET /stores/:storeId/affiliates`.
 */
export type GetAffiliatesBaseInput = {
  id?: string;
  name?: string;
  email?: string;
  code?: string;
  status?: AffiliateStatus;
  statistics?: boolean;
  from?: string;
  to?: string;
  limit?: number;
};

/**
 * Query params de listagem de afiliados.
 *
 * Impede combinar `page` e `cursor` na mesma requisição.
 */
export type GetAffiliatesInput =
  | (GetAffiliatesBaseInput & { page?: number; cursor?: never })
  | (GetAffiliatesBaseInput & { cursor: string; page?: never });

/**
 * Payload para criação de afiliado (`POST /stores/:storeId/affiliates`).
 */
export type CreateAffiliateInput = {
  name: string;
  email: string;
  code: string;
  image?: string | null;
  metadata?: Record<string, unknown> | null;
  commissionRules?: AffiliateCommissionRule[] | null;
};

/**
 * Payload para atualização de afiliado (`PUT /stores/:storeId/affiliates/:affiliateId`).
 *
 * Observação: todos os campos são opcionais, mas a API exige ao menos 1 campo no body.
 */
export type UpdateAffiliateInput = {
  name?: string;
  email?: string;
  code?: string;
  image?: string | null;
  status?: AffiliateStatus;
  metadata?: Record<string, unknown> | null;
  commissionRules?: AffiliateCommissionRule[];
};

/**
 * Payload para rastrear clique de afiliado (`POST /stores/:storeId/clicks`).
 */
export type TrackAffiliateClickInput = {
  ref: string;
};

/**
 * Códigos de resposta para rastreamento de clique de afiliado.
 */
export type TrackAffiliateClickCode = "CLICK_TRACKED" | "CLICK_IGNORED";

/**
 * Resposta de listagem de afiliados.
 */
export type GetAffiliatesResponse = {
  code: string;
  affiliates: Affiliate[];
  pagination: AffiliatePagination;
};

/**
 * Resposta de criação de afiliado.
 */
export type CreateAffiliateResponse = {
  code: string;
  affiliate: Affiliate;
};

/**
 * Resposta de atualização de afiliado.
 */
export type UpdateAffiliateResponse = {
  code: string;
  affiliate: Affiliate;
};

/**
 * Resposta de exclusão de afiliado.
 */
export type DeleteAffiliateResponse = {
  code: string;
};

/**
 * Resposta de rastreamento de clique de afiliado.
 */
export type TrackAffiliateClickResponse = {
  code: TrackAffiliateClickCode;
};

/**
 * Cliente de alto nível para operações do módulo de afiliados.
 */
export class Affiliates {
  /**
   * @param core Cliente base da SDK.
   */
  constructor(private core: CoreClient) {}

  /**
   * Lista afiliados de uma loja com filtros, paginação (offset ou cursor) e estatísticas opcionais.
   */
  get(storeId: string, input: GetAffiliatesInput = {}) {
    return getAffiliates(this.core, storeId, input);
  }

  /**
   * Cria um novo afiliado em uma loja.
   */
  post(storeId: string, input: CreateAffiliateInput) {
    return createAffiliate(this.core, storeId, input);
  }

  /**
   * Atualiza um afiliado existente.
   */
  put(storeId: string, affiliateId: string, input: UpdateAffiliateInput) {
    return updateAffiliate(this.core, storeId, affiliateId, input);
  }

  /**
   * Exclui um afiliado pausado há pelo menos 7 dias.
   */
  delete(storeId: string, affiliateId: string) {
    return deleteAffiliate(this.core, storeId, affiliateId);
  }

  /**
   * Registra um clique de referência de afiliado (endpoint público).
   */
  trackClick(storeId: string, input: TrackAffiliateClickInput | string) {
    return trackAffiliateClick(this.core, storeId, input);
  }
}
