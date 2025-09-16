export default function UserDetailsTable() {
  const users = [
    { name: 'Alice', age: 28, email: 'alice@example.com' },
    { name: 'Bob', age: 34, email: 'bob@example.com' },
    { name: 'Charlie', age: 25, email: 'charlie@example.com' },
  ];
  return (
    <div style={{ marginTop: 32 }}>
      <h3>User Details</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 12 }}>
        <thead>
          <tr style={{ background: '#f5f5f5' }}>
            <th style={{ border: '1px solid #ddd', padding: 8 }}>Name</th>
            <th style={{ border: '1px solid #ddd', padding: 8 }}>Age</th>
            <th style={{ border: '1px solid #ddd', padding: 8 }}>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <tr key={idx}>
              <td style={{ border: '1px solid #ddd', padding: 8 }}>{user.name}</td>
              <td style={{ border: '1px solid #ddd', padding: 8 }}>{user.age}</td>
              <td style={{ border: '1px solid #ddd', padding: 8 }}>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
