import type { CoreClient } from "../../../client";
import type {
  TrackAffiliateClickInput,
  TrackAffiliateClickResponse,
} from "../index";

export async function trackAffiliateClick(
  core: CoreClient,
  storeId: string,
  input: TrackAffiliateClickInput | string,
): Promise<TrackAffiliateClickResponse> {
  const payload: TrackAffiliateClickInput =
    typeof input === "string" ? { ref: input } : input;

  const { data } = await core.http.post<TrackAffiliateClickResponse>(
    `/stores/${encodeURIComponent(storeId)}/clicks`,
    payload,
  );

  return data;
}
