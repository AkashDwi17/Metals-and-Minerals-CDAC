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
import "./header.css";

import homeBtn from "../../images/newassets/homeBtn.png";
import searchBtn from "../../images/newassets/aboutBtn.png";
import glossary from "../../images/newassets/glossaryBtn.png";
import faqs from "../../images/newassets/faqsBtn.png";
import about from "../../images/newassets/aboutBtn.png";

import yentra from "../../images/newassets/yentra.png";
import puta from "../../images/newassets/puta.png";
import musha from "../../images/newassets/musha.png";
import koshthi from "../../images/newassets/koshthi.png";
import drugs from "../../images/newassets/drugs.png";

export default function Header() {
  return (
    <div className="fullscreen-bg">
      
      {/* 🔹 Top Navigation Buttons */}
      <nav>
        <ul>
          <li><Link to="/home"><img src={homeBtn} alt="home" /></Link></li>
          <li><Link to="/search"><img src={searchBtn} alt="search" /></Link></li>
          <li><Link to="/glossary"><img src={glossary} alt="glossary" /></Link></li>
          <li><Link to="/faqs"><img src={faqs} alt="faqs" /></Link></li>
          <li><Link to="/about"><img src={about} alt="about" /></Link></li>
        </ul>
      </nav>

      {/* 🔹 Center Icons */}
      <div className="icons-container">
        <ul>
          <li><Link to="/yantra"><img src={yentra} alt="yantra" /></Link></li>
          <li><Link to="/puta"><img src={puta} alt="puta" /></Link></li>
          <li><Link to="/musha"><img src={musha} alt="musha" /></Link></li>
          <li><Link to="/koshthi"><img src={koshthi} alt="koshthi" /></Link></li>
          <li><Link to="/drugs"><img src={drugs} alt="drugs" /></Link></li>
        </ul>
      </div>

    </div>
  );
}


