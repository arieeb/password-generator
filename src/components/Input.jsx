import React, { useState }from "react";
import "./Input.css";
import { motion } from "framer-motion";

const Input = () => {
  const [length, setLength] = useState(12);
  const [uppercase, setUppercase] = useState(true);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(true);
  const [special, setSpecial] = useState(false);
  const [password, setPassword] = useState("");

const generatePassword = () => {
  let chars = "";

  if (uppercase) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  if (lowercase) chars += "abcdefghijklmnopqrstuvwxyz";
  if (numbers) chars += "0123456789";
  if (special) chars += "!@#$%^&*()_+";

  if (chars === "") return;
  let result = "";
  for (let i = 0; i < length; i++) {
    result += chars[Math.floor(Math.random() * chars.length)];
  }

  setPassword(result);
};
const copyPassword = () => {
  navigator.clipboard.writeText(password);
};

const containerVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      when: "beforeChildren",
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};


  return (
    <motion.div
    className="input-container"
    variants={containerVariants}
    initial="hidden"
    animate="visible"
  >

      {/* Password Input */}
      <motion.div
        className="password-wrapper"
        variants={itemVariants}
        whileHover={{ scale: 1.02 }}
      >

        <input
          type="text"
          value={password}
          placeholder="Generate password..."
          readOnly
        />
        <button className="copy-btn" onClick={copyPassword}>📋</button>
        </motion.div>
      

      {/* Volume Style Slider */}
      <motion.div
        className="slider-wrapper"
        variants={itemVariants}
      >
        <label>Password Length</label>
        <input type="range" min="4" max="20" 
         value={length}
         onChange={(e) => setLength(e.target.value)}/>
        <span className="length-value">{length}</span>
      </motion.div>

      <motion.div
  className="options"
  variants={itemVariants}
>
  <motion.label
    variants={itemVariants}
    whileHover={{ x: 5 }}
  >
    <input
      type="checkbox"
      checked={uppercase}
      onChange={() => setUppercase(!uppercase)}
    />
    Uppercase Letters (A-Z)
  </motion.label>

  <motion.label
    variants={itemVariants}
    whileHover={{ x: 5 }}
  >
    <input
      type="checkbox"
      checked={lowercase}
      onChange={() => setLowercase(!lowercase)}
    />
    Lowercase Letters (a-z)
  </motion.label>

  <motion.label
    variants={itemVariants}
    whileHover={{ x: 5 }}
  >
    <input
      type="checkbox"
      checked={numbers}
      onChange={() => setNumbers(!numbers)}
    />
    Numbers (0-9)
  </motion.label>

  <motion.label
    variants={itemVariants}
    whileHover={{ x: 5 }}
  >
    <input
      type="checkbox"
      checked={special}
      onChange={() => setSpecial(!special)}
    />
    Special Characters (!@#$%...)
  </motion.label>
</motion.div>

      {/* Generate Button */}
      <motion.button
        className="generate-btn"
        variants={itemVariants}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="generate-btn"
        onClick={generatePassword}
      >
        Generate
        </motion.button>

</motion.div>
  );
};

export default Input;