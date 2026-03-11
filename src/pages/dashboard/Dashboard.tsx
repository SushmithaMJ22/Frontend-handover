import { motion } from "framer-motion";
import Sidebar from "../../components/Sidebar";

export default function Dashboard() {
  return (
    <div style={{display:"flex"}}>

      <Sidebar/>

      <div style={{padding:"20px",flex:1}}>
        <h1>Dashboard</h1>

        <div style={{display:"flex",gap:"20px"}}>

          <motion.div
            whileHover={{ scale:1.05 }}
            style={{
              background:"#3b82f6",
              color:"white",
              padding:"20px",
              borderRadius:"8px"
            }}
          >
            Total Handovers
          </motion.div>

          <motion.div
            whileHover={{ scale:1.05 }}
            style={{
              background:"#10b981",
              color:"white",
              padding:"20px",
              borderRadius:"8px"
            }}
          >
            Active Projects
          </motion.div>

        </div>
      </div>

    </div>
  );
}
