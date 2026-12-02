// src/features/profile/utils/select-profile.test.ts
import { describe, it, expect } from "vitest";
import { selectProfile } from "./select-profile";
import type { Profile } from "@/features/profile/types";

const customer = {
  id: "cust-1", profile_type: "customer", first_name: "Илья", last_name: "Test",
  phone: "+7000", company_name: null, created_at: "2024-01-01",
} as Profile;

const business = {
  id: "biz-1", profile_type: "business", first_name: null, last_name: null,
  phone: "+7111", company_name: "Acme", created_at: "2024-02-01",
} as Profile;

describe("selectProfile", () => {
  it("возвращает customer как базу, business — вложенно", () => {
    const result = selectProfile([customer, business]);
    expect(result.id).toBe("cust-1");
    expect(result.profile_type).toBe("customer");
    expect(result.first_name).toBe("Илья");
    expect(result.business).toEqual({
      id: "biz-1", company_name: "Acme", phone: "+7111",
    });
  });

  it("business = null, если бизнес-профиля нет", () => {
    expect(selectProfile([customer]).business).toBeNull();
  });

  it("не мутирует исходный массив", () => {
    const profiles = [customer, business];
    const snapshot = JSON.parse(JSON.stringify(profiles));
    selectProfile(profiles);
    expect(profiles).toEqual(snapshot); // ← упадёт, если в find вернётся `=` вместо `===`
  });

  it("находит профили в любом порядке", () => {
    const result = selectProfile([business, customer]);
    expect(result.id).toBe("cust-1");
    expect(result.business?.id).toBe("biz-1");
  });

  it("бросает Error, если нет customer", () => {
    expect(() => selectProfile([business])).toThrow(/customer/i);
  });
});