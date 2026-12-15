import type { CoreClient } from "../../../client";
import type { DeleteStoreResponse } from "../index";

export async function deleteStore(
  core: CoreClient,
  storeId: string,
): Promise<DeleteStoreResponse> {
  const { data } = await core.http.delete<DeleteStoreResponse>(
    `/stores/${storeId}`,
  );

  return data;
}
