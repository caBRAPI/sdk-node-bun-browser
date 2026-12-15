import type { CoreClient } from "../../../client";
import type { CreateStoreInput, CreateStoreResponse } from "../index";

export async function createStore(
  core: CoreClient,
  input: CreateStoreInput,
): Promise<CreateStoreResponse> {
  const { data } = await core.http.post<CreateStoreResponse>("/stores", input);

  return data;
}
