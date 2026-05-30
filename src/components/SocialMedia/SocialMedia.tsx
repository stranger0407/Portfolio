import { motion } from "motion/react"
import linkedin from "../../assets/linkedin.svg";
import githubIcon from "../../assets/github.svg";
import whatsapp from "../../assets/whatsapp.svg";
import { profile } from "../../constants/ResumeConstant";

const whatsappNumber = profile.phone.replace(/\D/g, "");

const socialLinks = [
  { href: profile.linkedin, icon: linkedin, alt: "linkedin", label: "LinkedIn Profile" },
  { href: profile.github, icon: githubIcon, alt: "github", label: "GitHub Profile" },
  { 
    href: profile.leetcode, 
    icon: "https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png", 
    alt: "leetcode", 
    label: "LeetCode Profile",
    style: { filter: 'invert(1)' }
  },
  { 
    href: `https://api.whatsapp.com/send/?phone=${whatsappNumber}&text=Hello+Raja+I+found+your+contact+through+portfolio+site.%0A%0A`, 
    icon: whatsapp, 
    alt: "whatsapp", 
    label: "WhatsApp Contact" 
  },
];

export default function SocialMedia(){
    return(
        <motion.div
        className="socialmedia"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.0 }}
      >
        {socialLinks.map((social, index) => (
          <motion.a
            key={social.alt}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 + index * 0.1 }}
            whileHover={{ y: -1, scale: 1.03 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.img 
              src={social.icon} 
              alt={social.alt}
              style={social.style}
            />
          </motion.a>
        ))}
      </motion.div>
    )
}
