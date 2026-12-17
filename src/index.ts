import { CoreClient, CoreClientOptions } from "./core/client";
import { Affiliates } from "./core/module/affiliates/index";
import { Categories } from "./core/module/categories/index";
import { Coupons } from "./core/module/coupons/index";
import { Pages } from "./core/module/pages/index";
import { Payments } from "./core/module/payments/index";
import { Products } from "./core/module/products/index";
import { Stores } from "./core/module/stores/index";
import { Webhooks } from "./core/module/webhooks/index";

/**
 * Re-exporta módulo e tipos públicos de afiliados
 */
export {
  type Affiliate,
  type AffiliateCommissionRule,
  type AffiliateCommissionRuleType,
  type AffiliateMetricPoint,
  type AffiliateMetricSeries,
  type AffiliateMetrics,
  type AffiliatePagination,
  type AffiliateStatistics,
  type AffiliateStatus,
  Affiliates,
  type CreateAffiliateInput,
  type CreateAffiliateResponse,
  type DeleteAffiliateResponse,
  type GetAffiliatesBaseInput,
  type GetAffiliatesInput,
  type GetAffiliatesResponse,
  type TrackAffiliateClickCode,
  type TrackAffiliateClickInput,
  type TrackAffiliateClickResponse,
  type UpdateAffiliateInput,
  type UpdateAffiliateResponse,
} from "./core/module/affiliates/index";
/**
 * Re-exporta núcleo do cliente (builder e tipos)
 */
export { CoreClient, type CoreClientOptions };

/**
 * SDK principal da caBRAPI
 */
export class caBRAPI {
  public affiliates: Affiliates;
  public categories: Categories;
  public coupons: Coupons;
  public payments: Payments;
  public pages: Pages;
  public products: Products;
  public stores: Stores;
  public webhooks: Webhooks;

  constructor(options: CoreClientOptions | string = new CoreClientOptions()) {
    const resolved =
      typeof options === "string" ? new CoreClientOptions(options) : options;
    const core = new CoreClient(resolved);

    this.affiliates = new Affiliates(core);
    this.categories = new Categories(core);
    this.coupons = new Coupons(core);
    this.payments = new Payments(core);
    this.pages = new Pages(core);
    this.products = new Products(core);
    this.stores = new Stores(core);
    this.webhooks = new Webhooks(core);
  }
}
