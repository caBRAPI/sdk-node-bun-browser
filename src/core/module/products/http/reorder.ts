import type { CoreClient } from "../../../client";
import type { ReorderProductsResponse } from "../index";

export async function reorderProducts(
  core: CoreClient,
  storeId: string,
  productIds: string[],
): Promise<ReorderProductsResponse> {
  const { data } = await core.http.put<ReorderProductsResponse>(
    `/stores/${storeId}/products/reorder`,
    { productIds },
  );

  return data;
}
