import { AdminRegisterForm } from "@/components/admin-register-form";
import { AuthNavbar } from "@/components/auth-navbar";
import { SectionHeader } from "@/components/section-header";

export default function AdminRegisterPage() {
  return (
    <>
      <AuthNavbar />
      <div className="page-shell page-shell-with-nav">
        <section
          className="hero-card"
          style={{ maxWidth: "760px", margin: "12px auto 0" }}
        >
          <SectionHeader
            kicker="Admin Register"
            title="สมัคร Admin"
            titleClassName="hero-title"
            titleStyle={{ maxWidth: "10ch" }}
          />
          <AdminRegisterForm />
        </section>
      </div>
    </>
  );
}
