import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Zap, Shield, Users, Award, Target } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "TECHNOLOGIE AVANCÉE",
      description: "Nous utilisons les dernières technologies pour offrir une expérience utilisateur exceptionnelle."
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "PERFORMANCE OPTIMALE",
      description: "Notre plateforme est optimisée pour des performances maximales et une vitesse de chargement rapide."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "SÉCURITÉ MAXIMALE",
      description: "Vos données sont protégées par les meilleures technologies de sécurité disponibles."
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "ÉQUIPE EXPERTE",
      description: "Notre équipe de développeurs experts travaille sans relâche pour améliorer votre expérience."
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "QUALITÉ PREMIUM",
      description: "Nous nous engageons à fournir des produits et services de la plus haute qualité."
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "INNOVATION CONSTANTE",
      description: "Nous innovons continuellement pour rester à la pointe de la technologie."
    }
  ];

  return (
    <div className="min-h-screen bg-bg py-20">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="heading-cyber-primary mb-6">
            À PROPOS DE CYBER TECH
          </h1>
          <p className="text-muted text-lg max-w-3xl mx-auto">
            Nous sommes une entreprise de technologie de pointe, spécialisée dans le développement 
            de solutions e-commerce innovantes et performantes. Notre mission est de révolutionner 
            l'expérience d'achat en ligne avec des technologies de dernière génération.
          </p>
        </motion.div>

        {/* Mission Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card-cyber p-12 mb-20"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="heading-cyber-secondary mb-6">NOTRE MISSION</h2>
              <p className="text-muted text-lg mb-6">
                Chez CYBER TECH, nous croyons que l'avenir du commerce électronique réside dans 
                l'intégration harmonieuse de la technologie et de l'expérience utilisateur. 
                Notre mission est de créer des plateformes e-commerce qui ne se contentent 
                pas de vendre des produits, mais qui offrent une expérience immersive et 
                technologique unique.
              </p>
              <p className="text-muted text-lg">
                Nous nous engageons à fournir des solutions innovantes qui transforment 
                la façon dont les entreprises interagissent avec leurs clients, en utilisant 
                les dernières avancées en intelligence artificielle, réalité augmentée et 
                technologies web modernes.
              </p>
            </div>
            <div className="text-center">
              <div className="w-64 h-64 mx-auto bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <Cpu className="w-32 h-32 text-bg" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-20"
        >
          <h2 className="heading-cyber-secondary text-center mb-12">NOS VALEURS</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 * index }}
                className="card-hover-cyber p-6 text-center"
              >
                <div className="text-primary mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-text font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="card-cyber p-12"
        >
          <h2 className="heading-cyber-secondary text-center mb-12">NOTRE IMPACT</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1000+</div>
              <div className="text-muted">Projets Réalisés</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">500+</div>
              <div className="text-muted">Clients Satisfaits</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
              <div className="text-muted">Uptime Garanti</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-muted">Support Technique</div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
