import type { CoreClient } from "../../../client";
import type { UpdateStoreInput, UpdateStoreResponse } from "../index";

export async function updateStore(
  core: CoreClient,
  storeId: string,
  input: UpdateStoreInput,
): Promise<UpdateStoreResponse> {
  const { data } = await core.http.put<UpdateStoreResponse>(
    `/stores/${storeId}`,
    input,
  );

  return data;
}
