import type { CoreClient } from "../../../client";
import type { DeleteAffiliateResponse } from "../index";

export async function deleteAffiliate(
  core: CoreClient,
  storeId: string,
  affiliateId: string,
): Promise<DeleteAffiliateResponse> {
  const { data } = await core.http.delete<DeleteAffiliateResponse>(
    `/stores/${encodeURIComponent(storeId)}/affiliates/${encodeURIComponent(affiliateId)}`,
  );

  return data;
}
