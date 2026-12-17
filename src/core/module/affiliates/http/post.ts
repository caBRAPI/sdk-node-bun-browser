import type { CoreClient } from "../../../client";
import type { CreateAffiliateInput, CreateAffiliateResponse } from "../index";

export async function createAffiliate(
  core: CoreClient,
  storeId: string,
  input: CreateAffiliateInput,
): Promise<CreateAffiliateResponse> {
  const { data } = await core.http.post<CreateAffiliateResponse>(
    `/stores/${encodeURIComponent(storeId)}/affiliates`,
    input,
  );

  return data;
}
