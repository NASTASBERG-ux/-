import { expect, test } from "vitest";
import { formatPrice } from "@/lib/format";
import { movingSteps } from "@/lib/moving-steps";

test("цена форматируется как в макете", () => {
  expect(formatPrice(79000)).toMatch(/^79\s000\s₽\s\/\sмес\.$/);
});

test("в пути семь шагов, текущий — Документы", () => {
  expect(movingSteps).toHaveLength(7);

  const current = movingSteps.filter((step) => step.status === "current");
  expect(current).toHaveLength(1);
  expect(current[0].label).toBe("Документы");
  expect(current[0].href).toBe("/documents");

  expect(movingSteps.filter((step) => step.status === "done")).toHaveLength(3);
  expect(movingSteps.filter((step) => step.status === "upcoming")).toHaveLength(
    3,
  );
});
