// import { Container, Typography } from '@mui/material'
// import React from 'react'
// import { motion } from "framer-motion"

// export const Header = () => {
//     return (
//         <div>
//             <Container
//                 maxWidth="lg"
//                 style={{ marginTop: "20px" }}
//             >
//                 <Typography
//                     variant='h5'
//                     style={{ color: "grey" }}
//                     justifyContent={'center'}
//                     alignItems={'center'}
//                     textAlign={'center'}
//                     fontWeight={'light'}
//                 >
//                     Traditional Medicine - Metals & Minerals
//                 </Typography>
//             </Container>
//         </div>
//     )
// }

// import { Container, Typography } from '@mui/material'
// import React from 'react'
// import { motion, AnimatePresence } from "framer-motion"

// export const Header = () => {
//     return (
//         <div>
//             <Container
//                 maxWidth="lg"
//                 style={{ marginTop: "20px", display: "flex", justifyContent: "center", alignItems: "center" }}
//             >
//                 <Typography
//                     variant='h5'
//                     style={{ color: "grey", textAlign: "center" }}
//                     fontWeight={'light'}
//                 >
//                     <AnimatePresence>
//                         <motion.div 
//                             key="text"
//                             initial={{ y: -50 }} 
//                             animate={{ y: 0 }} 
//                             exit={{ y: -50 }}
//                         >
//                             Traditional Medicine - Metals & Minerals
//                         </motion.div>
//                     </AnimatePresence>
//                 </Typography>
//             </Container>
//         </div>
//     )
// }

import React from "react";
import { Link } from "react-router-dom";
import "./Header.css";

import homeBtn from "../../images/newassets/homeBtn.png";
import searchBtn from "../../images/newassets/searchBtn.png";
import glossary from "../../images/newassets/glossaryBtn.png";
import faqs from "../../images/newassets/faqsBtn.png";
import about from "../../images/newassets/aboutBtn.png";

export default function Header() {
  return (
    <nav className="header-nav">
      <ul>
        <li><Link to="/home"><img src={homeBtn} alt="home" /></Link></li>
        <li><Link to="/search"><img src={searchBtn} alt="search" /></Link></li>
        <li><Link to="/glossary"><img src={glossary} alt="glossary" /></Link></li>
        <li><Link to="/faqs"><img src={faqs} alt="faqs" /></Link></li>
        <li><Link to="/about"><img src={about} alt="about" /></Link></li>
      </ul>
    </nav>
  );
}
