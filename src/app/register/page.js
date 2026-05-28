import AuthForm from "@/components/AuthForm";
import PageShell from "@/components/PageShell";

export default function RegisterPage() {
  return (
    <PageShell>
      <section className="grid min-h-[calc(100vh-128px)] place-items-center bg-[#fff8fc] px-4 py-16">
        <AuthForm mode="register" />
      </section>
    </PageShell>
  );
}
