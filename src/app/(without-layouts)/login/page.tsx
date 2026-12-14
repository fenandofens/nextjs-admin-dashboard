import { BrandLogo } from "@/components/common/brand-logo";
import { SurfaceCard } from "@/features/portal/components/surface-card";
import { PortalThemeScope } from "@/app/(with-layouts)/portal-theme-scope";
import { LoginForm } from "./login-form";

export default function LoginPage() {
  return (
    <PortalThemeScope>
      <main className="flex min-h-screen items-center justify-center p-4 sm:p-8">
        <div className="w-full max-w-md space-y-6">
          <div className="flex justify-center">
            <BrandLogo withText />
          </div>
          <SurfaceCard className="p-5 sm:p-7">
            <h1 className="text-xl font-semibold text-[var(--fyne-primary-text)]">Sign in to Fyne Portal</h1>
            <p className="mt-2 text-sm leading-6 text-[var(--fyne-secondary-text)]">Use the local demo account to preview the owner dashboard.</p>
            <LoginForm />
            <p className="mt-5 rounded-xl border border-[var(--fyne-border)] p-3 text-xs leading-5 text-[var(--fyne-secondary-text)]">
              Demo only: this screen does not authenticate with Supabase or protect dashboard routes and data. Do not use real credentials here.
            </p>
          </SurfaceCard>
        </div>
      </main>
    </PortalThemeScope>
  );
}
