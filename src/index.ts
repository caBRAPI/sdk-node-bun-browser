import { CoreClient, CoreClientOptions } from "./core/client";
import { Categories } from "./core/module/categories/index";
import { Coupons } from "./core/module/coupons/index";
import { Pages } from "./core/module/pages/index";
import { Payments } from "./core/module/payments/index";
import { Products } from "./core/module/products/index";
import { Stores } from "./core/module/stores/index";
import { Webhooks } from "./core/module/webhooks/index";

/**
 * Re-exporta núcleo do cliente (builder e tipos)
 */
export { CoreClient, type CoreClientOptions };

/**
 * SDK principal da caBRAPI
 */
export class caBRAPI {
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

    this.categories = new Categories(core);
    this.coupons = new Coupons(core);
    this.payments = new Payments(core);
    this.pages = new Pages(core);
    this.products = new Products(core);
    this.stores = new Stores(core);
    this.webhooks = new Webhooks(core);
  }
}
