export default function Users() {
  const users = [
    { id: 1, name: "John", email: "john@gmail.com" },
    { id: 2, name: "Emma", email: "emma@gmail.com" },
    { id: 3, name: "David", email: "david@gmail.com" },
  ];

  return (
    <div style={{ background: "white", padding: "20px", borderRadius: "10px" }}>
      <h2>Users List</h2>

      <table width="100%" style={{ marginTop: "15px", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f1f5f9" }}>
            <th style={{ padding: "10px" }}>ID</th>
            <th style={{ padding: "10px" }}>Name</th>
            <th style={{ padding: "10px" }}>Email</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td style={{ padding: "10px", textAlign: "center" }}>{user.id}</td>
              <td style={{ padding: "10px" }}>{user.name}</td>
              <td style={{ padding: "10px" }}>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
