export default function AddHandover() {
  return (
    <div style={{padding:"20px"}}>
      <h2>Add Handover</h2>

      <input placeholder="Customer Name" /><br/><br/>
      <input placeholder="Contact Person" /><br/><br/>
      <input placeholder="Phone Number" /><br/><br/>
      <input placeholder="Email" /><br/><br/>

      <select>
        <option>AVX</option>
        <option>APV</option>
        <option>AG</option>
        <option>ASF</option>
      </select>

      <br/><br/>

      <button>Submit</button>
    </div>
  );
}
