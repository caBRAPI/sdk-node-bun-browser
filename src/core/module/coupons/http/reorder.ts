import type { CoreClient } from "../../../client";
import type { ReorderCouponsResponse } from "../index";

export async function reorderCoupons(
  core: CoreClient,
  storeId: string,
  couponIds: string[],
): Promise<ReorderCouponsResponse> {
  const { data } = await core.http.put<ReorderCouponsResponse>(
    `/stores/${storeId}/coupons/reorder`,
    { couponIds },
  );

  return data;
}
