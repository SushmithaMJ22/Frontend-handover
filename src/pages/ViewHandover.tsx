export default function ViewHandover() {
  return (
    <div style={{padding:"20px"}}>
      <h2>Handover Records</h2>

      <table border={1}>
        <thead>
          <tr>
            <th>Customer</th>
            <th>Product</th>
            <th>Engineer</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>ABC Company</td>
            <td>AVX</td>
            <td>John</td>
            <td>Completed</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

