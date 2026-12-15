import type { CoreClient } from "../../../client";
import type { GetPaymentsInput, GetPaymentsResponse } from "../index";

export async function getPayments(
  core: CoreClient,
  storeId: string,
  input: GetPaymentsInput = {},
): Promise<GetPaymentsResponse> {
  const { data } = await core.http.get<GetPaymentsResponse>(
    `/stores/${storeId}/payments`,
    {
      params: {
        page: input.page,
        limit: input.limit,
      },
    },
  );

  return data;
}
