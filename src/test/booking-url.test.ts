import { describe, expect, it } from "vitest";

import {
  buildWhatsAppUrl,
  DEFAULT_WHATSAPP_NUMBER,
  normalizeSouthAfricanWhatsAppNumber,
} from "@/lib/booking";

describe("booking WhatsApp destination", () => {
  it("opens a prepared message for the supplied South African number", () => {
    expect(DEFAULT_WHATSAPP_NUMBER).toBe("060 191 0837");
    expect(normalizeSouthAfricanWhatsAppNumber(DEFAULT_WHATSAPP_NUMBER)).toBe("27601910837");

    const target = new URL(buildWhatsAppUrl("Hello, I would like to book.", DEFAULT_WHATSAPP_NUMBER));
    expect(target.origin).toBe("https://wa.me");
    expect(target.pathname).toBe("/27601910837");
    expect(target.searchParams.get("text")).toBe("Hello, I would like to book.");
  });
});