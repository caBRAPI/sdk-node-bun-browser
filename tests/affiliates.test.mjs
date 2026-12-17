import assert from "node:assert/strict";
import { afterEach, describe, it } from "node:test";
import { Affiliates, CoreClient, caBRAPI } from "../dist/index.js";

const originalFetch = globalThis.fetch;

/**
 * Creates a mocked global fetch recording calls and returning JSON payloads.
 */
function mockFetch(handler) {
  const calls = [];
  globalThis.fetch = async (url, init) => {
    const call = {
      url: String(url),
      method: init?.method ?? "GET",
      headers: init?.headers ?? {},
      body: init?.body ? JSON.parse(String(init.body)) : undefined,
    };
    calls.push(call);
    const result = await handler(call);
    const status = result.status ?? 200;
    const statusText = result.statusText ?? (status < 400 ? "OK" : "Error");
    return new Response(JSON.stringify(result.body), {
      status,
      statusText,
      headers: { "content-type": "application/json" },
    });
  };
  return calls;
}

afterEach(() => {
  globalThis.fetch = originalFetch;
});

const SAMPLE_AFFILIATE = {
  id: "aff-1",
  name: "Maria Silva",
  email: "maria@example.com",
  code: "maria-silva",
  image: "https://cdn.example.com/maria.png",
  status: "ativo",
  pausedAt: null,
  commissionRules: [
    { type: "PRODUCT", targetId: "prod-1", commission: 20, position: 0 },
    { type: "DEFAULT", commission: 10, position: 1 },
  ],
  metadata: { channel: "youtube" },
  storeId: "store-1",
  createdAt: "2026-12-16T00:00:00.000Z",
  updatedAt: "2026-12-16T00:00:00.000Z",
};

describe("caBRAPI affiliates module", () => {
  it("should expose Affiliates instance on caBRAPI client", () => {
    const client = new caBRAPI("test_api_key");
    assert.ok(client.affiliates instanceof Affiliates);
  });

  it("should list affiliates with default options and raw Authorization header", async () => {
    const calls = mockFetch(() => ({
      body: {
        code: "AFFILIATES_FETCHED",
        affiliates: [SAMPLE_AFFILIATE],
        pagination: {
          page: 1,
          limit: 20,
          total: 1,
          totalPages: 1,
          nextCursor: null,
          hasMore: false,
        },
      },
    }));

    const client = new caBRAPI("cabrapi_live_key");
    const res = await client.affiliates.get("store-1");

    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "GET");
    assert.equal(
      calls[0].url,
      "https://api.cabrapi.com.br/v1/stores/store-1/affiliates",
    );
    assert.equal(calls[0].headers.Authorization, "cabrapi_live_key");
    assert.equal(res.code, "AFFILIATES_FETCHED");
    assert.equal(res.affiliates.length, 1);
    assert.equal(res.affiliates[0].code, "maria-silva");
    assert.equal(res.pagination.total, 1);
  });

  it("should forward filters, offset pagination, and statistics query params", async () => {
    const affiliateWithStats = {
      ...SAMPLE_AFFILIATE,
      statistics: { revenue: 1500.5, sales: 12, clicks: 340 },
      metrics: {
        commissions: {
          totalCount: 12,
          totalValue: 180.25,
          graph: [{ date: "2026-12-15", total: 180.25 }],
        },
        affiliateRevenue: {
          totalCount: 12,
          totalValue: 1500.5,
          graph: [{ date: "2026-12-15", total: 1500.5 }],
        },
      },
    };

    const calls = mockFetch(() => ({
      body: {
        code: "AFFILIATES_FETCHED",
        affiliates: [affiliateWithStats],
        pagination: {
          page: 2,
          limit: 10,
          total: 11,
          totalPages: 2,
          nextCursor: null,
          hasMore: false,
        },
      },
    }));

    const client = new caBRAPI(
      new CoreClient.Options()
        .apiKey("cabrapi_live_key")
        .baseURL("https://sandbox.cabrapi.com.br/v1"),
    );

    const res = await client.affiliates.get("store-1", {
      id: "aff-1",
      name: "Maria",
      email: "maria@example.com",
      code: "maria-silva",
      status: "ativo",
      statistics: true,
      from: "2026-12-01",
      to: "2026-12-16",
      page: 2,
      limit: 10,
    });

    assert.equal(calls.length, 1);
    const parsedUrl = new URL(calls[0].url);
    assert.equal(parsedUrl.origin, "https://sandbox.cabrapi.com.br");
    assert.equal(parsedUrl.pathname, "/v1/stores/store-1/affiliates");
    assert.equal(parsedUrl.searchParams.get("id"), "aff-1");
    assert.equal(parsedUrl.searchParams.get("name"), "Maria");
    assert.equal(parsedUrl.searchParams.get("email"), "maria@example.com");
    assert.equal(parsedUrl.searchParams.get("code"), "maria-silva");
    assert.equal(parsedUrl.searchParams.get("status"), "ativo");
    assert.equal(parsedUrl.searchParams.get("statistics"), "true");
    assert.equal(parsedUrl.searchParams.get("from"), "2026-12-01");
    assert.equal(parsedUrl.searchParams.get("to"), "2026-12-16");
    assert.equal(parsedUrl.searchParams.get("page"), "2");
    assert.equal(parsedUrl.searchParams.get("limit"), "10");
    assert.equal(parsedUrl.searchParams.get("cursor"), null);
    assert.equal(calls[0].headers.Authorization, "cabrapi_live_key");
    assert.equal(res.affiliates[0].statistics?.clicks, 340);
    assert.equal(res.affiliates[0].metrics?.commissions.totalValue, 180.25);
  });

  it("should support cursor pagination without sending page param", async () => {
    const calls = mockFetch(() => ({
      body: {
        code: "AFFILIATES_FETCHED",
        affiliates: [SAMPLE_AFFILIATE],
        pagination: {
          nextCursor: "cursor_next_token",
          hasMore: true,
          limit: 25,
        },
      },
    }));

    const client = new caBRAPI("cabrapi_live_key");
    const res = await client.affiliates.get("store-1", {
      cursor: "cursor_prev_token",
      limit: 25,
    });

    const parsedUrl = new URL(calls[0].url);
    assert.equal(parsedUrl.searchParams.get("cursor"), "cursor_prev_token");
    assert.equal(parsedUrl.searchParams.get("limit"), "25");
    assert.equal(parsedUrl.searchParams.get("page"), null);
    assert.equal(res.pagination.nextCursor, "cursor_next_token");
    assert.equal(res.pagination.hasMore, true);
  });

  it("should create an affiliate via POST /stores/:storeId/affiliates", async () => {
    const calls = mockFetch(() => ({
      status: 201,
      body: {
        code: "AFFILIATE_CREATED",
        affiliate: SAMPLE_AFFILIATE,
      },
    }));

    const client = new caBRAPI("cabrapi_live_key");
    const payload = {
      name: "Maria Silva",
      email: "maria@example.com",
      code: "maria-silva",
      image: "https://cdn.example.com/maria.png",
      metadata: { channel: "youtube" },
      commissionRules: [
        { type: "PRODUCT", targetId: "prod-1", commission: 20, position: 0 },
        { type: "DEFAULT", commission: 10, position: 1 },
      ],
    };

    const res = await client.affiliates.post("store-1", payload);

    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "POST");
    assert.equal(
      calls[0].url,
      "https://api.cabrapi.com.br/v1/stores/store-1/affiliates",
    );
    assert.equal(calls[0].headers.Authorization, "cabrapi_live_key");
    assert.deepEqual(calls[0].body, payload);
    assert.equal(res.code, "AFFILIATE_CREATED");
    assert.equal(res.affiliate.id, "aff-1");
  });

  it("should update an affiliate via PUT /stores/:storeId/affiliates/:affiliateId", async () => {
    const pausedAffiliate = {
      ...SAMPLE_AFFILIATE,
      status: "inativo",
      pausedAt: "2026-12-16T12:00:00.000Z",
      metadata: null,
    };

    const calls = mockFetch(() => ({
      body: {
        code: "AFFILIATE_UPDATED",
        affiliate: pausedAffiliate,
      },
    }));

    const client = new caBRAPI("cabrapi_live_key");
    const payload = {
      status: "inativo",
      metadata: null,
    };

    const res = await client.affiliates.put("store-1", "aff-1", payload);

    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "PUT");
    assert.equal(
      calls[0].url,
      "https://api.cabrapi.com.br/v1/stores/store-1/affiliates/aff-1",
    );
    assert.equal(calls[0].headers.Authorization, "cabrapi_live_key");
    assert.deepEqual(calls[0].body, payload);
    assert.equal(res.code, "AFFILIATE_UPDATED");
    assert.equal(res.affiliate.status, "inativo");
    assert.equal(res.affiliate.pausedAt, "2026-12-16T12:00:00.000Z");
  });

  it("should delete an affiliate via DELETE /stores/:storeId/affiliates/:affiliateId", async () => {
    const calls = mockFetch(() => ({
      body: {
        code: "AFFILIATE_DELETED",
      },
    }));

    const client = new caBRAPI("cabrapi_live_key");
    const res = await client.affiliates.delete("store-1", "aff-1");

    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "DELETE");
    assert.equal(
      calls[0].url,
      "https://api.cabrapi.com.br/v1/stores/store-1/affiliates/aff-1",
    );
    assert.equal(calls[0].headers.Authorization, "cabrapi_live_key");
    assert.equal(res.code, "AFFILIATE_DELETED");
  });

  it("should track affiliate click with object payload on public client without Authorization header", async () => {
    const calls = mockFetch(() => ({
      body: {
        code: "CLICK_TRACKED",
      },
    }));

    const publicClient = new caBRAPI();
    const res = await publicClient.affiliates.trackClick("store-1", {
      ref: "maria-silva",
    });

    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "POST");
    assert.equal(
      calls[0].url,
      "https://api.cabrapi.com.br/v1/stores/store-1/clicks",
    );
    assert.equal(calls[0].headers.Authorization, undefined);
    assert.deepEqual(calls[0].body, { ref: "maria-silva" });
    assert.equal(res.code, "CLICK_TRACKED");
  });

  it("should track affiliate click with string ref shorthand and handle CLICK_IGNORED", async () => {
    const calls = mockFetch(() => ({
      body: {
        code: "CLICK_IGNORED",
      },
    }));

    const publicClient = new caBRAPI();
    const res = await publicClient.affiliates.trackClick(
      "store-1",
      "unknown-ref",
    );

    assert.equal(calls.length, 1);
    assert.equal(calls[0].method, "POST");
    assert.deepEqual(calls[0].body, { ref: "unknown-ref" });
    assert.equal(res.code, "CLICK_IGNORED");
  });

  it("should propagate API error responses when a request fails", async () => {
    mockFetch(() => ({
      status: 400,
      statusText: "Bad Request",
      body: {
        code: "AFFILIATE_NOT_PAUSED",
      },
    }));

    const client = new caBRAPI("cabrapi_live_key");
    await assert.rejects(
      () => client.affiliates.delete("store-1", "aff-1"),
      (err) => {
        assert.deepEqual(err, { code: "AFFILIATE_NOT_PAUSED" });
        return true;
      },
    );
  });
});
