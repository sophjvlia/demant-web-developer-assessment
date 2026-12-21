import { describe, expect, it } from "vitest";
import { GET } from "@/app/api/mock-cms/products/route";

describe("mock CMS locale validation", () => {
  it("returns 404 JSON for an unknown locale", async () => {
    const response = GET(
      new Request("http://localhost/api/mock-cms/products?locale=xx-XX"),
    );

    expect(response.status).toBe(404);
    await expect(response.json()).resolves.toMatchObject({
      error: "Unsupported locale: xx-XX",
    });
  });
});
