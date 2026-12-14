import { StaffOrganisationView } from "@/features/portal/staff-organisation-view";

export default async function StaffOrganisationPage({ params }: { params: Promise<{ organisationId: string }> }) {
  const { organisationId } = await params;
  return <StaffOrganisationView organisationId={organisationId} />;
}
