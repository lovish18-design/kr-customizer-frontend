import DashboardPreview from "@/components/DashboardPreview";
import PageShell from "@/components/PageShell";

export default function DashboardPage() {
  return (
    <PageShell>
      <section className="bg-mist py-10 sm:py-14">
        <div className="container-page">
          <DashboardPreview />
        </div>
      </section>
    </PageShell>
  );
}
