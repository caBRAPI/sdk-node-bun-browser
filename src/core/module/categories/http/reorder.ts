import type { CoreClient } from "../../../client";
import type { ReorderCategoriesResponse } from "../index";

export async function reorderCategories(
  core: CoreClient,
  storeId: string,
  categoryIds: string[],
): Promise<ReorderCategoriesResponse> {
  const { data } = await core.http.put<ReorderCategoriesResponse>(
    `/stores/${storeId}/categories/reorder`,
    { categoryIds },
  );

  return data;
}
