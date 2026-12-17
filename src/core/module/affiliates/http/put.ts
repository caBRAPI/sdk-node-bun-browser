import type { CoreClient } from "../../../client";
import type { UpdateAffiliateInput, UpdateAffiliateResponse } from "../index";

export async function updateAffiliate(
  core: CoreClient,
  storeId: string,
  affiliateId: string,
  input: UpdateAffiliateInput,
): Promise<UpdateAffiliateResponse> {
  const { data } = await core.http.put<UpdateAffiliateResponse>(
    `/stores/${encodeURIComponent(storeId)}/affiliates/${encodeURIComponent(affiliateId)}`,
    input,
  );

  return data;
}
