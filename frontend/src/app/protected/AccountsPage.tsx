import PageHeader from "../../components/ui/PageHeader";
import AccountsTable from "../../features/accounts/AccountsTable";

export default function AccountsPage() {
  return (
    <section className="page">
      <PageHeader
        eyebrow="Administration"
        title="Accounts"
        description="View every registered account in the system."
      />

      <div className="content-grid">
        <AccountsTable />
      </div>
    </section>
  );
}
