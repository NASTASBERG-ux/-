export type MovingStepStatus = "done" | "current" | "upcoming";

export interface MovingStep {
  id: string;
  number: number;
  label: string;
  status: MovingStepStatus;
  href?: string;
}

export const movingSteps: MovingStep[] = [
  { id: "anketa", number: 1, label: "Анкета", status: "done" },
  { id: "zhilye", number: 2, label: "Жильё", status: "done" },
  { id: "prosmotr", number: 3, label: "Просмотр", status: "done" },
  {
    id: "dokumenty",
    number: 4,
    label: "Документы",
    status: "current",
    href: "/documents",
  },
  { id: "zaloh", number: 5, label: "Залог", status: "upcoming" },
  { id: "perevozka", number: 6, label: "Перевозка", status: "upcoming" },
  { id: "adaptaciya", number: 7, label: "Адаптация", status: "upcoming" },
];
