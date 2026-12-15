import type { CoreClient } from "../../../client";
import type { GetStoreByIdResponse } from "../index";

export async function getStoreById(
  core: CoreClient,
  storeId: string,
): Promise<GetStoreByIdResponse> {
  const { data } = await core.http.get<GetStoreByIdResponse>(
    `/stores/${storeId}`,
  );

  return data;
}
