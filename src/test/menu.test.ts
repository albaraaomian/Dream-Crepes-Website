import { describe, expect, it } from "vitest";
import { menu, categories, featuredItems, filterMenu, openStatus, addToCart, changeQuantity, subtotal, priceLabel } from "@/lib/menu";

const first = menu.find((item) => item.id === "classic-crepe")!;

describe("Dream Crepes menu and order rules", () => {
  it("ships categories in the listed order", () => {
    expect(categories).toEqual([
      "Crêpes",
      "Waffles",
      "Mini Pancakes",
      "Bowls",
      "Cups",
      "Fruit Cakes",
      "Cheesecakes",
      "Mojitos",
      "Extras",
    ]);
    expect(menu.filter((item) => item.category === "Crêpes")).toHaveLength(9);
    expect(menu.filter((item) => item.category === "Waffles")).toHaveLength(8);
    expect(menu.filter((item) => item.category === "Mini Pancakes")).toHaveLength(8);
    expect(menu.filter((item) => item.category === "Bowls")).toHaveLength(4);
    expect(menu.filter((item) => item.category === "Cups")).toHaveLength(2);
    expect(menu.filter((item) => item.category === "Fruit Cakes")).toHaveLength(6);
    expect(menu.filter((item) => item.category === "Cheesecakes")).toHaveLength(4);
    expect(menu.filter((item) => item.category === "Mojitos")).toHaveLength(6);
    expect(menu.filter((item) => item.category === "Extras")).toHaveLength(1);
  });

  it("features the shop favorites in DoorDash order", () => {
    expect(featuredItems.map((item) => item.id)).toEqual([
      "nutella-and-fruits-crepe",
      "kinder-crepe",
      "classic-acai",
      "biscoff-crepe",
      "pizookie",
      "dubai-crepe",
    ]);
  });

  it("keeps every listed item in stock", () => {
    expect(menu.every((item) => item.inStock)).toBe(true);
    expect(filterMenu("", true)).toHaveLength(menu.length);
  });

  it("filters names and descriptions case insensitively", () => {
    expect(filterMenu("DUBAI", false).map((item) => item.name)).toEqual([
      "Dubai Crêpe",
      "Strawberry Dubai Cup",
      "Dubai Cheesecake",
    ]);
  });

  it("does not add sold-out items", () => {
    expect(addToCart([], { ...first, inStock: false })).toEqual([]);
  });

  it("adds repeated items and computes the exact subtotal", () => {
    const cart = addToCart(addToCart([], first), first);
    expect(cart[0]?.quantity).toBe(2);
    expect(subtotal(cart)).toBe(2398);
  });

  it("removes an item at zero quantity", () => {
    const cart = addToCart([], first);
    expect(changeQuantity(cart, cart[0]!.key, -1)).toEqual([]);
  });

  it("does not treat a missing price as free", () => {
    const unpriced = { ...first, id: "unpriced", price: null };
    expect(priceLabel(unpriced)).toBe("Ask for price");
    expect(subtotal(addToCart([], unpriced))).toBe(0);
  });

  it("is open at 12:30 AM and closed at 3 PM for overnight hours", () => {
    // America/Detroit, 4 PM–2 AM. December is EST (UTC-5).
    expect(openStatus(new Date("2026-12-14T05:30:00Z")).open).toBe(true); // 12:30 AM
    expect(openStatus(new Date("2026-12-14T20:00:00Z")).open).toBe(false); // 3:00 PM
    expect(openStatus(new Date("2026-12-14T21:00:00Z")).open).toBe(true); // 4:00 PM
    expect(openStatus(new Date("2026-12-15T06:59:00Z")).open).toBe(true); // 1:59 AM
    expect(openStatus(new Date("2026-12-15T07:00:00Z")).open).toBe(false); // 2:00 AM
  });

  it("follows daylight saving time in the configured time zone", () => {
    // July is EDT (UTC-4).
    expect(openStatus(new Date("2026-07-14T04:30:00Z")).open).toBe(true); // 12:30 AM
    expect(openStatus(new Date("2026-07-14T19:00:00Z")).open).toBe(false); // 3:00 PM
    expect(openStatus(new Date("2026-07-14T20:00:00Z")).open).toBe(true); // 4:00 PM
  });
});
