import { getErrorMessage } from "../../api/axios";
import { useAccounts } from "../../queries/accounts.queries";

/**
 * Superuser-only list of every account.
 */
export default function AccountsTable() {
  const usersQuery = useAccounts();

  return (
    <div className="card panel">
      <div className="panel-header">
        <div>
          <h2>All accounts (superuser)</h2>
          <p className="hint">Only the superuser can see this list.</p>
        </div>
      </div>

      {usersQuery.isPending && <p className="hint">Loading accounts...</p>}

      {usersQuery.data && (
        <div className="table-wrap">
          <table className="accounts-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Email</th>
                <th>Role</th>
                <th>Created</th>
              </tr>
            </thead>
            <tbody>
              {usersQuery.data.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.email}</td>
                  <td>
                    <span className={`badge role ${user.role}`}>{user.role}</span>
                  </td>
                  <td>{new Date(user.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {usersQuery.error && (
        <p className="error" role="alert">
          {getErrorMessage(usersQuery.error)}
        </p>
      )}
    </div>
  );
}
