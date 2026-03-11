import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <motion.div
      initial={{ x:-200 }}
      animate={{ x:0 }}
      transition={{ duration:0.5 }}
      style={{
        width:"200px",
        height:"100vh",
        background:"#1f2937",
        color:"white",
        padding:"20px"
      }}
    >
      <h3>Menu</h3>

      <p><Link to="/dashboard">Dashboard</Link></p>
      <p><Link to="/add-handover">Add Handover</Link></p>
      <p><Link to="/view-handover">View Handover</Link></p>
      <p><Link to="/reports">Reports</Link></p>
      <p><Link to="/users">Users</Link></p>
    </motion.div>
  );
}


