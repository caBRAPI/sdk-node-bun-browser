import type { CoreClient } from "../../../client";
import type { DeleteWebhookInput, DeleteWebhookResponse } from "../index";

export async function deleteWebhook(
  core: CoreClient,
  storeId: string,
  input: DeleteWebhookInput,
): Promise<DeleteWebhookResponse> {
  const { data } = await core.http.delete<DeleteWebhookResponse>(
    `/stores/${storeId}/webhooks`,
    {
      data: input,
    },
  );
  return data;
}
