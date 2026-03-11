import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh",
      background:"#f4f6f9"
    }}>

      <motion.div
        initial={{ opacity:0, y:-60 }}
        animate={{ opacity:1, y:0 }}
        transition={{ duration:0.6 }}
        style={{
          background:"white",
          padding:"40px",
          borderRadius:"10px",
          boxShadow:"0 10px 30px rgba(0,0,0,0.2)"
        }}
      >
        <h2>Login</h2>

        <input placeholder="Username" /><br/><br/>
        <input type="password" placeholder="Password" /><br/><br/>

        <motion.button
          whileHover={{ scale:1.05 }}
          whileTap={{ scale:0.95 }}
          onClick={()=>navigate("/dashboard")}
        >
          Login
        </motion.button>

      </motion.div>

    </div>
  );
}
