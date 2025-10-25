import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-bg py-20">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="heading-cyber-primary mb-4">
            CONTACTEZ-NOUS
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Notre équipe technique est à votre disposition pour toute question ou assistance.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Informations de contact */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="card-cyber p-8">
              <h2 className="heading-cyber-secondary mb-6">INFORMATIONS DE CONTACT</h2>
              
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary/20 rounded-lg">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-text font-semibold">Email</h3>
                    <p className="text-muted">CYBERtech@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-text font-semibold">Téléphone</h3>
                    <p className="text-muted">0021696452273</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-primary/20 rounded-lg">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-text font-semibold">Localisation</h3>
                    <p className="text-muted">4100 MEDNINE TUNIS</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-text font-semibold">Horaires</h3>
                    <p className="text-muted">Lun - Ven: 9h00 - 18h00</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Formulaire de contact */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="card-cyber p-8"
          >
            <h2 className="heading-cyber-secondary mb-6">ENVOYEZ-NOUS UN MESSAGE</h2>
            
            <form className="space-y-6">
              <div>
                <label className="block text-text font-medium mb-2">Nom</label>
                <input
                  type="text"
                  className="input-cyber"
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label className="block text-text font-medium mb-2">Email</label>
                <input
                  type="email"
                  className="input-cyber"
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label className="block text-text font-medium mb-2">Sujet</label>
                <input
                  type="text"
                  className="input-cyber"
                  placeholder="Sujet de votre message"
                />
              </div>

              <div>
                <label className="block text-text font-medium mb-2">Message</label>
                <textarea
                  className="input-cyber h-32 resize-none"
                  placeholder="Votre message..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="btn-neon w-full"
              >
                ENVOYER LE MESSAGE
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
