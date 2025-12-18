import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Twitter, Youtube, Instagram, Twitch } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Footer = () => {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Youtube, href: '#', label: 'YouTube' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Twitch, href: '#', label: 'Twitch' },
  ];

  const footerLinks = [
    { path: '/', label: t('nav.home') },
    { path: '/about', label: t('nav.about') },
    { path: '/teams', label: t('nav.teams') },
    { path: '/games', label: t('nav.games') },
    { path: '/career', label: t('nav.career') },
  ];

  return (
    <footer className="bg-[#383636]  border-t border-border ">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-orbitron text-4xl font-bold text-white  mb-4 "
            >
               <img
          src="/assets/T1Logo.png"
          className="h-[120px] w-[60px] mt-[-30px]"
          alt="T1 Logo"
        />
            </motion.div>
            <p className="text-ehite max-w-md mb-6 cursor-target">
              T1 is a premier esports organization committed to building a legacy of excellence 
              across multiple competitive gaming titles.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4 ">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-10 h-10 bg-white rounded-full flex items-center justify-center border border-border hover:border-[#4d0606] hover:bg-[#760707]  cursor-target transition-colors"
                >
                  <social.icon className="w-5 h-5 text-black  hover:text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-orbitron text-sm font-bold mb-6 text-white hover:text-red-800">QUICK LINKS</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[#fefefe] hover:text-[red] transition-colors cursor-target text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-orbitron text-sm font-bold mb-6 text-white">
              {t('footer.newsletter')}
            </h4>
            <div className="flex flex-col gap-3 ">
              <input
                type="email"
                placeholder={t('footer.newsletter.placeholder')}
                className="bg-secondary border border-border rounded-md px-4 py-3 text-sm focus:outline-none focus:border-primary cursor-target transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="bg-primary text-primary-foreground font-orbitron text-xs font-bold py-3 px-6 rounded-md hover:bg-primary/90 cursor-target transition-colors"
              >
                {t('footer.newsletter.button')}
              </motion.button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <p className="text-center text-white text-sm">
            {t('footer.rights')}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
