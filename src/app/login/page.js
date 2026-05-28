import AuthForm from "@/components/AuthForm";
import PageShell from "@/components/PageShell";

export default function LoginPage() {
  return (
    <PageShell>
      <section className="grid min-h-[calc(100vh-128px)] place-items-center bg-mist px-4 py-16">
        <AuthForm mode="login" />
      </section>
    </PageShell>
  );
}
