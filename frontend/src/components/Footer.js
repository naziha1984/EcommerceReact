import React, { memo, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin,
  Zap,
  Cpu,
  Shield,
  Brain,
  Target,
  Eye
} from 'lucide-react';

const Footer = memo(() => {
  const socialLinks = useMemo(() => [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ], []);

  const navigationLinks = useMemo(() => [
    { name: 'Accueil', href: '/' },
    { name: 'Produits', href: '/products' },
    { name: 'À propos', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ], []);

  const serviceLinks = useMemo(() => [
    { name: 'Support Technique', href: '/support' },
    { name: 'Documentation', href: '/docs' },
    { name: 'API', href: '/api' },
    { name: 'Statut Système', href: '/status' }
  ], []);

  return (
    <motion.footer 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="bg-slate-950/95 backdrop-blur-cyber border-t border-slate-800"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-1"
          >
            <div className="flex items-center space-x-3 mb-6">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.5 }}
                className="relative"
              >
                <Cpu className="h-8 w-8 text-primary" />
                <motion.div
                  className="absolute inset-0 bg-primary/20 rounded-full blur-md"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </motion.div>
              <div className="flex flex-col">
                <span className="font-orbitron text-2xl font-bold text-text tracking-wider">
                  CYBER
                </span>
                <span className="font-poppins text-xs text-muted tracking-widest">
                  TECH
                </span>
              </div>
            </div>
            
            <p className="text-muted mb-6 font-poppins leading-relaxed">
              Technologie de pointe pour l'avenir du commerce électronique. 
              Interface révolutionnaire et expérience utilisateur optimale.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-muted">
                <Mail className="h-4 w-4 text-primary" />
                <span className="font-poppins">CYBERtech@gmail.com</span>
              </div>
              <div className="flex items-center space-x-3 text-muted">
                <Phone className="h-4 w-4 text-primary" />
                <span className="font-poppins">0021696452273</span>
              </div>
              <div className="flex items-center space-x-3 text-muted">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="font-poppins">4100 MEDNINE TUNIS</span>
              </div>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-orbitron text-lg font-semibold text-text mb-6 tracking-wider">
              NAVIGATION
            </h3>
            <ul className="space-y-3">
              {navigationLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link 
                    to={link.href} 
                    className="nav-link-cyber group flex items-center"
                  >
                    <Zap className="h-4 w-4 mr-2 group-hover:animate-pulse" />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h3 className="font-orbitron text-lg font-semibold text-text mb-6 tracking-wider">
              SERVICES TECH
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link, index) => (
                <motion.li
                  key={link.name}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Link 
                    to={link.href} 
                    className="nav-link-cyber group flex items-center"
                  >
                    <Brain className="h-4 w-4 mr-2 group-hover:animate-pulse" />
                    {link.name}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Social & Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h3 className="font-orbitron text-lg font-semibold text-text mb-6 tracking-wider">
              RÉSEAU TECH
            </h3>
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="w-10 h-10 bg-primary/10 hover:bg-primary/20 border border-primary/30 rounded-full flex items-center justify-center text-primary hover:text-accent transition-all duration-300 hover:shadow-neon"
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-muted">
                <Shield className="h-4 w-4 text-primary" />
                <span className="font-poppins text-sm">Sécurité Quantique Activée</span>
              </div>
              <div className="flex items-center space-x-2 text-muted">
                <Target className="h-4 w-4 text-primary" />
                <span className="font-poppins text-sm">IA Prédictive Active</span>
              </div>
              <div className="flex items-center space-x-2 text-muted">
                <Eye className="h-4 w-4 text-primary" />
                <span className="font-poppins text-sm">Surveillance 24/7</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="divider-cyber my-8"
        />

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
        >
          <div className="text-muted font-poppins text-sm">
            © 2024 CyberTech. Tous droits réservés. Interface révolutionnaire.
          </div>
          
          <div className="flex items-center space-x-6 text-sm">
            <Link to="/privacy" className="nav-link-cyber">
              Confidentialité
            </Link>
            <Link to="/terms" className="nav-link-cyber">
              Conditions
            </Link>
            <Link to="/cookies" className="nav-link-cyber">
              Cookies
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;