import type { CoreClient } from "../../../client";
import type { GetWebhooksResponse } from "../index";

export async function getWebhooks(
  core: CoreClient,
  storeId: string,
): Promise<GetWebhooksResponse> {
  const { data } = await core.http.get<GetWebhooksResponse>(
    `/stores/${storeId}/webhooks`,
  );

  return data;
}
