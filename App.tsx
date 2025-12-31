
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AppState, QuizAnswers } from './types';
import { EXPERT_DATA, IMAGES, QUIZ_QUESTIONS, DIFFERENTIATORS, STEPS } from './constants';
import { 
  Instagram, 
  ChevronRight, 
  ArrowRight, 
  CheckCircle2, 
  X, 
  MessageCircle,
  MapPin,
  Clock,
  Sparkles,
  ShieldCheck,
  Heart,
  UserCheck
} from 'lucide-react';

// --- Components ---

const Button: React.FC<{
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'outline' | 'whatsapp';
  icon?: React.ReactNode;
}> = ({ children, onClick, className = "", variant = 'primary', icon }) => {
  const variants = {
    primary: "bg-[#1A1A1A] text-white hover:bg-black",
    secondary: "bg-[#B68D40] text-white hover:bg-[#967332] btn-gold-glow animate-shine",
    outline: "border-2 border-[#B68D40] text-[#B68D40] hover:bg-[#B68D40] hover:text-white",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#128C7E] shadow-xl animate-pulse"
  };

  return (
    <button
      onClick={onClick}
      className={`
        flex items-center justify-center gap-2 px-6 py-4 md:px-8 md:py-5 rounded-full font-semibold 
        text-sm md:text-lg transition-all duration-300 transform active:scale-95
        ${variants[variant]} ${className}
      `}
    >
      {children}
      {icon === undefined ? <ChevronRight className="w-4 h-4 md:w-5 md:h-5" /> : icon}
    </button>
  );
};

const Quiz: React.FC<{ 
  onComplete: (answers: QuizAnswers) => void;
  onSkip: () => void;
}> = ({ onComplete, onSkip }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});

  const handleAnswer = (answer: string) => {
    const newAnswers = { ...answers, [QUIZ_QUESTIONS[currentStep].id]: answer };
    setAnswers(newAnswers);
    
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md" onClick={onSkip} />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-sm glass-card rounded-[2.5rem] shadow-2xl pt-16 pb-8 px-6"
      >
        {/* Floating Hero Photo with Premium Frame */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2">
           <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full p-1.5 bg-gradient-to-tr from-[#B68D40] via-white to-[#B68D40] shadow-2xl animate-floating">
              <div className="w-full h-full rounded-full border-4 border-white overflow-hidden shadow-inner">
                <img 
                  src={IMAGES.quizPortrait} 
                  className="w-full h-full object-cover"
                  alt="Dra. Renata Sacomam"
                />
              </div>
              {/* Decorative Sparkle */}
              <div className="absolute top-2 right-2 w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-md animate-pulse">
                <Sparkles className="w-3 h-3 text-[#B68D40]" />
              </div>
           </div>
        </div>

        <div className="text-center mb-6 mt-4">
           <span className="text-[10px] uppercase tracking-[0.4em] text-[#B68D40] font-black block mb-1">Dra. Renata Sacomam</span>
           <h2 className="text-lg font-serif-premium font-bold text-[#1A1A1A]">Avaliação de Perfil Exclusiva</h2>
        </div>

        <div className="mb-8">
          <div className="h-1.5 w-full bg-gray-100/30 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-gradient-to-r from-[#B68D40] to-[#D4AF37]" 
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-serif-premium font-medium text-[#1A1A1A] leading-tight text-center px-2">
              {QUIZ_QUESTIONS[currentStep].text}
            </h3>

            <div className="space-y-2 pt-2">
              {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleAnswer(option)}
                  className="w-full text-left p-4 rounded-2xl border border-gray-100 bg-white/60 hover:border-[#B68D40] hover:bg-white transition-all duration-300 group flex items-center justify-between shadow-sm active:scale-95"
                >
                  <span className="text-gray-700 font-medium text-xs md:text-sm group-hover:text-[#1A1A1A]">{option}</span>
                  <div className="w-6 h-6 rounded-full border border-gray-200 flex items-center justify-center group-hover:border-[#B68D40] group-hover:bg-[#B68D40]/5 transition-all">
                    <ChevronRight className="w-3 h-3 text-gray-300 group-hover:text-[#B68D40]" />
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <button onClick={onSkip} className="mt-8 w-full text-center text-[10px] text-gray-400 font-bold uppercase tracking-[0.3em] hover:text-[#B68D40] transition-colors">
           Pular para o site direto
        </button>
      </motion.div>
    </div>
  );
};

const Result: React.FC<{ 
  answers: QuizAnswers; 
  onContinue: () => void;
  onWhatsApp: () => void;
}> = ({ answers, onContinue, onWhatsApp }) => {
  return (
    <div className="fixed inset-0 z-50 bg-[#FDFBF7] flex flex-col items-center justify-center p-0 md:p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full h-full md:h-auto md:max-w-md bg-white md:rounded-[3rem] shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="relative h-1/3 md:h-72 w-full flex-shrink-0">
           <img 
            src={IMAGES.expert[0]} 
            alt="Dra Renata" 
            className="w-full h-full object-cover object-top"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
        </div>

        <div className="p-8 flex flex-col justify-between flex-grow">
          <div className="space-y-4 text-center">
            <div className="flex flex-col items-center">
              <span className="text-[#B68D40] font-bold text-[10px] uppercase tracking-[0.4em] mb-2">Análise de Perfil</span>
              <div className="h-0.5 w-12 bg-[#B68D40] rounded-full mb-6 opacity-30"></div>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif-premium text-[#1A1A1A] leading-tight font-bold">
              Perfil Compatível. <br/><span className="italic text-[#B68D40]">Você é a Paciente ideal.</span>
            </h2>
            <p className="text-gray-500 italic text-xs md:text-sm leading-relaxed px-4">
              "Com base nas suas respostas, o Método da <strong>Dra. Renata Sacomam</strong> consegue entregar exatamente a naturalidade e segurança que você procura."
            </p>
          </div>

          <div className="space-y-3 pt-8">
            <Button variant="secondary" onClick={onWhatsApp} className="w-full py-4 text-xs uppercase font-black tracking-widest" icon={<CheckCircle2 className="w-4 h-4" />}>
              1- Enviar minha avaliação DRA.
            </Button>
            
            <Button variant="whatsapp" onClick={onWhatsApp} className="w-full py-4 text-xs uppercase font-black tracking-widest" icon={<MessageCircle className="w-4 h-4" />}>
              2- CHAMAR NO WHATS SEM COMPROMISSO
            </Button>

            <button onClick={onContinue} className="w-full text-center text-gray-300 text-[10px] font-bold py-4 uppercase tracking-[0.2em] hover:text-[#B68D40] transition-colors">
              3- NÃO ENVIAR E CONTINUAR NO SITE
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Lightbox: React.FC<{ src: string; onClose: () => void }> = ({ src, onClose }) => (
  <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4" onClick={onClose}>
    <button className="absolute top-6 right-6 text-white bg-white/10 p-2 rounded-full backdrop-blur-md">
      <X className="w-8 h-8" />
    </button>
    <img src={src} alt="Resultado" className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl" />
  </div>
);

// --- Main Page Sections ---

const Navbar: React.FC = () => (
  <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <span className="text-lg md:text-xl font-serif-premium font-bold tracking-tight text-[#1A1A1A]">
        Dra. <span className="text-[#B68D40]">Renata Sacomam</span>
      </span>
      <a 
        href={EXPERT_DATA.whatsapp} 
        className="bg-[#1A1A1A] text-white px-5 py-2 rounded-full text-[10px] md:text-xs font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg active:scale-95"
      >
        Agendar
      </a>
    </div>
  </nav>
);

const LandingPage: React.FC = () => {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  const openWhatsApp = () => {
    window.open(EXPERT_DATA.whatsapp, '_blank');
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center overflow-hidden px-6 pb-12 pt-6">
        <div className="absolute inset-0 -z-10">
           <img 
            src={IMAGES.hero} 
            alt="Dra Renata" 
            className="w-full h-full object-cover object-[center_20%] md:object-[center_15%]"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-[#FDFBF7] via-[#FDFBF7]/30 to-black/20" />
        </div>

        <div className="max-w-4xl w-full text-center md:text-left space-y-6 pt-16 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-3"
          >
            <span className="text-[#B68D40] font-black text-[10px] uppercase tracking-[0.5em] drop-shadow-sm">Naturalidade & Exclusividade</span>
            <h1 className="text-4xl md:text-7xl font-serif-premium text-[#1A1A1A] leading-tight font-bold">
              Eu sou a <br/>
              <span className="italic font-normal text-[#B68D40]">Dra. Renata Sacomam</span>
            </h1>
            <p className="text-base md:text-xl text-gray-800 font-light max-w-lg leading-relaxed mx-auto md:mx-0">
              Transformando sua autoestima através de uma harmonização facial que respeita sua essência.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col md:flex-row items-center gap-4 pt-4"
          >
            <Button variant="secondary" onClick={openWhatsApp} className="w-full md:w-auto px-10 shadow-2xl">
              SABER MAIS SOBRE A CONSULTA
            </Button>
            <p className="text-[10px] text-gray-400 font-black tracking-[0.3em] uppercase">
              Primeira Avaliação em Caarapó
            </p>
          </motion.div>
        </div>
      </section>

      {/* Authority Section - Compact */}
      <section className="py-16 md:py-24 px-6 bg-[#FDFBF7]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 md:order-1">
             <div className="absolute -inset-3 border border-[#B68D40]/20 rounded-[2.5rem] transform rotate-1" />
             <img 
              src={IMAGES.expert[1]} 
              alt="Dra Renata" 
              className="relative w-full rounded-[2rem] shadow-xl"
             />
          </div>
          <div className="space-y-6 order-1 md:order-2 text-center md:text-left">
            <h2 className="text-3xl md:text-5xl font-serif-premium text-[#1A1A1A] italic">
              Seu rosto <br/> <span className="not-italic font-bold text-[#B68D40]">Sua melhor versão</span>
            </h2>
            <div className="space-y-4 text-sm md:text-lg text-gray-600 leading-relaxed">
              <p>
                O segredo da harmonização perfeita é a elegância do detalhe. Acredito em resultados que realçam seu brilho sem nunca parecerem artificiais.
              </p>
              <p>
                Cada protocolo é desenvolvido com precisão científica e sensibilidade artística para valorizar o que você tem de melhor.
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-3 pt-2">
              {[
                { icon: <Sparkles className="w-4 h-4" />, text: "Realce da Beleza Nata" },
                { icon: <ShieldCheck className="w-4 h-4" />, text: "Segurança & Ciência" },
                { icon: <Heart className="w-4 h-4" />, text: "Atendimento Humanizado" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-[#1A1A1A] font-bold text-xs bg-white p-4 rounded-2xl border border-[#B68D40]/10 shadow-sm">
                  <div className="text-[#B68D40]">{item.icon}</div>
                  {item.text}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results - Compact Grid */}
      <section className="py-16 md:py-24 px-6 bg-white rounded-[3rem] mx-2 md:mx-6 shadow-sm border border-gray-50">
        <div className="max-w-6xl mx-auto text-center mb-10 space-y-3">
           <span className="text-[#B68D40] font-black text-[10px] uppercase tracking-[0.5em]">Resultados Reais</span>
           <h2 className="text-3xl md:text-5xl font-serif-premium text-[#1A1A1A] italic">A arte da transformação</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
          {IMAGES.results.slice(0, 8).map((src, i) => (
            <motion.div 
              key={i}
              whileTap={{ scale: 0.96 }}
              className="aspect-square rounded-3xl overflow-hidden shadow-md cursor-pointer relative group"
              onClick={() => setSelectedImg(src)}
            >
              <img src={src} alt={`Resultado ${i}`} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                 <div className="bg-white/20 backdrop-blur-md p-2 rounded-full border border-white/30">
                   <ChevronRight className="text-white w-5 h-5" />
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-10 text-center">
           <Button variant="outline" onClick={openWhatsApp} className="mx-auto text-[10px] py-4 px-10 tracking-[0.2em] font-black uppercase">
             Explorar mais no WhatsApp
           </Button>
        </div>
      </section>

      {/* Why Section - Premium Dark */}
      <section className="py-20 px-6 bg-[#1A1A1A] text-white rounded-[4rem] mx-2 md:mx-6 mt-16 overflow-hidden">
        <div className="max-w-6xl mx-auto text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-[#B68D40]/10 rounded-full blur-[100px] -z-10" />
          
          <h2 className="text-2xl md:text-4xl font-serif-premium italic mb-12">Por que confiar no <span className="text-[#B68D40] not-italic font-bold">Meu Método?</span></h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {DIFFERENTIATORS.map((item, i) => (
              <div key={i} className="p-8 bg-white/5 rounded-3xl border border-white/10 space-y-4 hover:bg-white/10 transition-colors group">
                <div className="w-12 h-12 bg-[#B68D40] rounded-2xl flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  {i === 0 && <Sparkles className="w-6 h-6" />}
                  {i === 1 && <ShieldCheck className="w-6 h-6" />}
                  {i === 2 && <Heart className="w-6 h-6" />}
                  {i === 3 && <UserCheck className="w-6 h-6" />}
                </div>
                <h3 className="text-lg font-bold text-white font-serif-premium">{item.title}</h3>
                <p className="text-gray-400 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - Elegant & Clean */}
      <section className="py-24 px-6 text-center space-y-10 bg-white">
         <div className="max-w-2xl mx-auto space-y-6">
           <h2 className="text-4xl md:text-7xl font-serif-premium text-[#1A1A1A] leading-tight font-bold italic">
             O realce que você deseja, <br/><span className="text-[#B68D40] not-italic">ao seu alcance.</span>
           </h2>
           <p className="text-base md:text-lg text-gray-500 font-light max-w-lg mx-auto leading-relaxed">
             Agenda exclusiva para novas avaliações gratuitas em Caarapó. Garanta seu horário personalizado.
           </p>
         </div>
         
         <div className="flex flex-col items-center gap-8">
            <Button variant="secondary" onClick={openWhatsApp} className="px-16 py-7 text-lg shadow-2xl">
              CLIQUE AQUI PARA AGENDAR
            </Button>
            <div className="flex flex-wrap justify-center items-center gap-8 text-gray-400 text-[9px] uppercase tracking-[0.4em] font-black">
               <span className="flex items-center gap-2"><MapPin className="w-3 h-3 text-[#B68D40]"/> Caarapó, MS</span>
               <span className="flex items-center gap-2"><MessageCircle className="w-3 h-3 text-[#B68D40]"/> Atendimento VIP</span>
            </div>
         </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] py-20 px-6 text-white text-center md:text-left">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-16">
          <div className="space-y-6">
            <span className="text-5xl md:text-7xl font-signature text-[#B68D40] block">Renata Sacomam</span>
            <p className="text-gray-500 text-[10px] uppercase tracking-[0.3em] font-bold">{EXPERT_DATA.address}</p>
          </div>
          <div className="flex flex-col items-center md:items-end gap-6">
            <div className="flex gap-4">
              <a href={EXPERT_DATA.instagram} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#B68D40] hover:border-[#B68D40] transition-all group">
                <Instagram className="w-5 h-5 text-[#B68D40] group-hover:text-white" />
              </a>
              <a href={EXPERT_DATA.whatsapp} className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#B68D40] hover:border-[#B68D40] transition-all group">
                <MessageCircle className="w-5 h-5 text-[#B68D40] group-hover:text-white" />
              </a>
            </div>
            <p className="text-gray-600 text-[9px] uppercase tracking-[0.2em] pt-4">© {new Date().getFullYear()} Renata Sacomam • Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <Lightbox src={selectedImg} onClose={() => setSelectedImg(null)} />
        )}
      </AnimatePresence>
    </div>
  );
};

// --- App Root Logic ---

export default function App() {
  const [view, setView] = useState<AppState>('ENTRY');
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers | null>(null);

  const startQuiz = () => setView('QUIZ');
  const skipToSite = () => setView('MAIN_SITE');

  const handleQuizComplete = (answers: QuizAnswers) => {
    setQuizAnswers(answers);
    setView('RESULT');
  };

  const handleWhatsAppAction = () => {
    let message = `Olá Dra. Renata! Fiz a avaliação exclusiva no seu site.\n\n`;
    if (quizAnswers) {
      QUIZ_QUESTIONS.forEach(q => {
        message += `*${q.text}*: ${quizAnswers[q.id]}\n`;
      });
    }
    const encoded = encodeURIComponent(message);
    window.open(`https://api.whatsapp.com/send/?phone=67992419509&text=${encoded}`, '_blank');
    setView('MAIN_SITE');
  };

  // Entry Screen Redesign
  if (view === 'ENTRY') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#FDFBF7] p-6 overflow-hidden">
         <div className="absolute inset-0 -z-10">
            <img src={IMAGES.hero} className="w-full h-full object-cover scale-110 opacity-30 blur-[4px]" alt="Background" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#FDFBF7] via-transparent to-transparent" />
         </div>
         
         <motion.div 
           initial={{ opacity: 0, scale: 0.9 }}
           animate={{ opacity: 1, scale: 1 }}
           className="relative max-w-xs w-full bg-white/80 backdrop-blur-2xl rounded-[3rem] p-10 shadow-2xl text-center space-y-10 border border-[#B68D40]/10"
         >
            <div className="space-y-4">
              <span className="text-4xl font-signature text-[#B68D40]">Seja bem-vinda</span>
              <h1 className="text-2xl font-serif-premium font-bold text-[#1A1A1A] leading-tight">Dra. Renata Sacomam</h1>
              <p className="text-gray-400 text-xs leading-relaxed font-light px-2">Especialista em realçar sua beleza natural com sofisticação.</p>
            </div>
            
            <div className="flex flex-col gap-4">
               <Button onClick={startQuiz} variant="secondary" className="w-full py-5 text-xs uppercase tracking-[0.3em] font-black shadow-xl">
                 Avaliação Grátis
               </Button>
               <button onClick={skipToSite} className="text-[9px] text-gray-300 font-black uppercase tracking-[0.3em] hover:text-[#B68D40] flex items-center justify-center gap-2 transition-colors">
                 Acessar site direto <ArrowRight className="w-3 h-3" />
               </button>
            </div>
         </motion.div>
      </div>
    );
  }

  return (
    <div className="antialiased selection:bg-[#B68D40] selection:text-white">
      <Navbar />
      <LandingPage />

      <AnimatePresence>
        {view === 'QUIZ' && (
          <Quiz 
            onComplete={handleQuizComplete} 
            onSkip={skipToSite}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {view === 'RESULT' && quizAnswers && (
          <Result 
            answers={quizAnswers}
            onContinue={skipToSite}
            onWhatsApp={handleWhatsAppAction}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
