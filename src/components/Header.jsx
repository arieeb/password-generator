import React from "react";
import { motion } from "framer-motion";
 import "./Header.css";
  const Header = () => { 
    return ( 
      <motion.div
      className="header"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        className="shield"
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        whileHover={{ scale: 1.1, rotate: 5 }}
      >🛡️ </motion.div>
      <motion.div
        className="text"
        initial={{ x: 50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      > <h1>
        Password Generator</h1> 
        <p>Create strong, secure passwords</p>
        </motion.div>
    </motion.div>
          );
         }; 
         export default Header;