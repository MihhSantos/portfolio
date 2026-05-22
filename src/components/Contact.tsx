import React from "react";
import { motion, Variants } from "framer-motion";
import { Mail, Phone, MapPin, Github, Linkedin, Building } from "lucide-react";
import Whatsapp from "../../public/whatsapp.webp";

const Contact: React.FC = () => {
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const name = (form.elements.namedItem("name") as HTMLInputElement).value;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const subject = (form.elements.namedItem("subject") as HTMLInputElement)
      .value;
    const message = (form.elements.namedItem("message") as HTMLTextAreaElement)
      .value;

    const phoneNumber = "5514988168763";
    const whatsappMessage = `Olá Jonathas, tudo bem? 🚀\n\nMeu nome é *${name}* e preenchi o formulário no seu portfólio. Gostaria de conversar com você!\n\n*Assunto:* ${subject}\n*Meu Email:* ${email}\n\n*Mensagem:*\n"${message}"\n\nAguardo seu retorno!`;
    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      whatsappMessage,
    )}`;

    window.open(whatsappLink, "_blank");
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 20 },
    },
  };

  return (
    <section
      id="contact"
      className="py-24 bg-background relative overflow-hidden"
      role="form"
    >
      {/* Background decoration */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#03E5FB]/10 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#E70149]/10 rounded-full blur-[120px] pointer-events-none"
      />



      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
            Entre em{" "}
            <span className="bg-gradient-to-r from-[#E70149] to-[#03E5FB] bg-clip-text text-transparent">
              Contato
            </span>
          </h2>
          <div className="w-24 h-1.5 bg-gradient-to-r from-[#E70149] to-[#03E5FB] mx-auto rounded-full decoration-glow"></div>
          <p className="text-lg text-gray-400 mt-6 max-w-2xl mx-auto leading-relaxed">
            Vamos conversar sobre seu próximo projeto? Estou sempre aberto a
            novas oportunidades e desafios.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid lg:grid-cols-2 gap-12"
        >
          {/* Contact Info */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div className="glass-card p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#03E5FB]/10 rounded-full blur-[80px] group-hover:bg-[#03E5FB]/20 transition-colors duration-500 pointer-events-none" />

              <h3 className="text-2xl font-bold text-white mb-8 tracking-wide relative z-10">
                Informações de Contato
              </h3>

              <div className="space-y-8 relative z-10">
                <div className="flex items-center gap-4 sm:gap-6 group/item hover:translate-x-2 transition-transform duration-300">
                  <div className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl flex-shrink-0 flex items-center justify-center border border-white/10 text-[#03E5FB] group-hover/item:border-[#03E5FB]/50 group-hover/item:shadow-[0_0_15px_rgba(3,229,251,0.3)] transition-all">
                    <Mail size={24} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-gray-300 text-sm uppercase tracking-wider mb-1">
                      Email
                    </h4>
                    <a
                      href="mailto:jonathaspereira673@gmail.com"
                      aria-label="Email"
                      className="text-white font-medium hover:text-[#03E5FB] transition-colors break-all text-sm sm:text-base"
                    >
                      jonathaspereira673@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 group/item hover:translate-x-2 transition-transform duration-300">
                  <div className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl flex-shrink-0 flex items-center justify-center border border-white/10 text-[#25D366] group-hover/item:border-[#25D366]/50 group-hover/item:shadow-[0_0_15px_rgba(37,211,102,0.3)] transition-all">
                    <Phone size={24} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-gray-300 text-sm uppercase tracking-wider mb-1">
                      Telefone
                    </h4>
                    <a
                      href="tel:+5514988168763"
                      aria-label="Telefone"
                      className="text-white font-medium hover:text-[#25D366] transition-colors text-sm sm:text-base"
                    >
                      +55 14 988168763
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 group/item hover:translate-x-2 transition-transform duration-300">
                  <div className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl flex-shrink-0 flex items-center justify-center border border-white/10 text-[#E70149] group-hover/item:border-[#E70149]/50 group-hover/item:shadow-[0_0_15px_rgba(231,1,73,0.3)] transition-all">
                    <MapPin size={24} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-gray-300 text-sm uppercase tracking-wider mb-1">
                      Localização
                    </h4>
                    <p className="text-white font-medium text-sm sm:text-base">
                      Bauru, São Paulo - Brasil
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 group/item hover:translate-x-2 transition-transform duration-300">
                  <div className="w-14 h-14 bg-white/5 backdrop-blur-md rounded-2xl flex-shrink-0 flex items-center justify-center border border-white/10 text-[#A855F7] group-hover/item:border-[#A855F7]/50 group-hover/item:shadow-[0_0_15px_rgba(168,85,247,0.3)] transition-all">
                    <Building size={24} />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold text-gray-300 text-sm uppercase tracking-wider mb-1">
                      Empresa
                    </h4>
                    <p className="text-white font-medium text-sm sm:text-base">Jhow Technology</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-white/10 relative z-10">
                <h4 className="font-semibold text-gray-300 mb-5 text-sm uppercase tracking-wider">
                  Redes Sociais
                </h4>
                <div className="flex gap-4">
                  <a
                    href="https://github.com/JHOW2004"
                    target="_blank"
                    aria-label="Github"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 text-white hover:bg-white/10 hover:border-white/30 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(255,255,255,0.1)] transition-all duration-300"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jonathas-pereira-gon%C3%A7alves-abb045211"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Linkedin"
                    className="w-12 h-12 bg-white/5 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/10 text-white hover:bg-[#0077B5]/20 hover:text-[#0077B5] hover:border-[#0077B5]/50 hover:-translate-y-1 hover:shadow-[0_5px_15px_rgba(0,119,181,0.2)] transition-all duration-300"
                  >
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-3xl border border-[#03E5FB]/20 bg-gradient-to-br from-[#03E5FB]/5 to-transparent relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#03E5FB]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <h3 className="text-2xl font-bold text-white mb-4 relative z-10">
                Jhow Technology
              </h3>
              <p className="text-gray-300 mb-6 leading-relaxed relative z-10">
                Minha empresa onde criamos diversos sistemas. Já tivemos dezenas
                de clientes, sendo o maior deles o Sebrae no projeto{" "}
                <span className="text-[#03E5FB] font-semibold">
                  ALI Academy
                </span>
                .
              </p>
              <div className="bg-black/40 backdrop-blur-sm p-5 rounded-2xl border border-white/5 relative z-10">
                <p className="text-sm font-medium text-gray-300 leading-relaxed border-l-2 border-[#E70149] pl-4">
                  Especializada em desenvolvimento de sistemas web, mobile e
                  soluções em nuvem.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-8 md:p-10 rounded-3xl border border-white/5 relative overflow-hidden h-max"
          >
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#E70149]/10 rounded-full blur-[100px] pointer-events-none" />

            <div className="flex flex-row justify-center items-center mb-10 relative z-10">
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Envie uma Mensagem
              </h3>
              <img
                src={Whatsapp}
                width={40}
                height={40}
                className="ml-4 drop-shadow-lg"
                alt="WhatsApp"
              />
            </div>

            <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2 pl-1"
                  >
                    Nome
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-[#03E5FB] focus:border-transparent transition-all outline-none text-white placeholder-gray-500"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2 pl-1"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-[#03E5FB] focus:border-transparent transition-all outline-none text-white placeholder-gray-500"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-gray-300 mb-2 pl-1"
                >
                  Assunto
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  required
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-[#03E5FB] focus:border-transparent transition-all outline-none text-white placeholder-gray-500"
                  placeholder="Assunto da mensagem"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-300 mb-2 pl-1"
                >
                  Mensagem
                </label>
                <textarea
                  id="message"
                  rows={6}
                  name="message"
                  required
                  className="w-full px-5 py-4 bg-white/5 border border-white/10 rounded-2xl focus:ring-2 focus:ring-[#03E5FB] focus:border-transparent transition-all outline-none text-white placeholder-gray-500 resize-none"
                  placeholder="Como posso te ajudar?"
                ></textarea>
              </div>

              <button
                type="submit"
                aria-label="Enviar Mensagem"
                className="w-full bg-gradient-to-r from-[#E70149] to-[#c2013d] text-white py-4 px-6 rounded-2xl font-bold tracking-wide hover:shadow-[0_0_20px_rgba(231,1,73,0.4)] transition-all duration-300 relative overflow-hidden group/btn mt-4"
              >
                <span className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full skew-x-12 group-hover/btn:animate-[shimmer_1.5s_infinite]"></span>
                <span className="relative z-10 flex items-center justify-center gap-2">
                  Enviar Mensagem no WhatsApp
                  <svg
                    className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    ></path>
                  </svg>
                </span>
              </button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
