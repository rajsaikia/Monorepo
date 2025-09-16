import { UserDetailsTable } from 'ui-components';
import { Calculator } from 'sub-app-2-components';

export default function PortalPage() {
  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', padding: 20, border: '1px solid #eee', borderRadius: 8 }}>
      <h2>User Portal (Sub-App-3)</h2>
      <p>Welcome to the user portal of Sub-App-3. Add your portal features here.</p>
  <UserDetailsTable />
  <Calculator />
    </div>
  );
}
