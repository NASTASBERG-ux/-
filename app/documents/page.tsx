import { DocumentChecklist } from "@/components/document-checklist";
import { PhoneShell } from "@/components/phone-shell";

export default function DocumentsPage() {
  return (
    <PhoneShell activeTab="home">
      <header className="bg-surface pb-6 pt-12 text-center">
        <h1 className="text-screen-title font-bold">Документы</h1>
      </header>

      <DocumentChecklist />
    </PhoneShell>
  );
}
