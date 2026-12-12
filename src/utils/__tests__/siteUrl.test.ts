import { afterEach, describe, expect, it, vi } from "vitest";
import { getSiteOrigin, getSiteUrl } from "@/utils/siteUrl";

describe("siteUrl", () => {
    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it("defaults to https://10000-blocks.marvinmaerz.com when NEXT_PUBLIC_SITE_URL is unset", () => {
        vi.stubEnv("NEXT_PUBLIC_SITE_URL", "");

        expect(getSiteUrl().toString()).toBe("https://10000-blocks.marvinmaerz.com/");
        expect(getSiteOrigin()).toBe("https://10000-blocks.marvinmaerz.com");
    });

    it("uses NEXT_PUBLIC_SITE_URL override and strips trailing slash in getSiteOrigin", () => {
        vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://staging.10000-blocks.marvinmaerz.com/");

        expect(getSiteUrl().toString()).toBe("https://staging.10000-blocks.marvinmaerz.com/");
        expect(getSiteOrigin()).toBe("https://staging.10000-blocks.marvinmaerz.com");
    });

    it("falls back to localhost in non-production when NEXT_PUBLIC_SITE_URL is invalid", () => {
        vi.stubEnv("NEXT_PUBLIC_SITE_URL", "not-a-valid-url");
        vi.stubEnv("NODE_ENV", "test");

        expect(getSiteUrl().toString()).toBe("http://localhost:3000/");
        expect(getSiteOrigin()).toBe("http://localhost:3000");
    });

    it("falls back to https://10000-blocks.marvinmaerz.com in production when NEXT_PUBLIC_SITE_URL is invalid", () => {
        vi.stubEnv("NEXT_PUBLIC_SITE_URL", "not-a-valid-url");
        vi.stubEnv("NODE_ENV", "production");

        expect(getSiteUrl().toString()).toBe("https://10000-blocks.marvinmaerz.com/");
        expect(getSiteOrigin()).toBe("https://10000-blocks.marvinmaerz.com");
    });
});
