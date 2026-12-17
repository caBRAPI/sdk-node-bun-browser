import type { CoreClient } from "../../../client";
import type { GetAffiliatesInput, GetAffiliatesResponse } from "../index";

export async function getAffiliates(
  core: CoreClient,
  storeId: string,
  input: GetAffiliatesInput = {},
): Promise<GetAffiliatesResponse> {
  const { data } = await core.http.get<GetAffiliatesResponse>(
    `/stores/${encodeURIComponent(storeId)}/affiliates`,
    {
      params: {
        id: input.id,
        name: input.name,
        email: input.email,
        code: input.code,
        status: input.status,
        statistics: input.statistics,
        from: input.from,
        to: input.to,
        page: input.page,
        limit: input.limit,
        cursor: input.cursor,
      },
    },
  );

  return data;
}
