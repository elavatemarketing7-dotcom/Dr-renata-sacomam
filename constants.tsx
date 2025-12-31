
import React from 'react';
import { ShieldCheck, Heart, Sparkles, UserCheck, MessageCircle, Calendar } from 'lucide-react';

export const EXPERT_DATA = {
  name: "Renata Sacomam",
  profession: "Harmonização Facial",
  address: "Rua Tiradentes, 106 - Centro, MS, Caarapó",
  whatsapp: "https://api.whatsapp.com/send/?phone=67992419509&text=Olá Dra. Renata! Gostaria de agendar minha primeira consulta gratuita.&type=phone_number&app_absent=0",
  instagram: "https://www.instagram.com/dr.renatasacomam/",
};

export const IMAGES = {
  hero: "https://i.imgur.com/lDuY17O.png",
  quizPortrait: "https://i.imgur.com/tXzZlW3.png",
  expert: [
    "https://i.imgur.com/lDuY17O.png",
    "https://i.imgur.com/gZQlO3e.png",
    "https://i.imgur.com/DLkRCOR.png",
    "https://i.imgur.com/rWokjq1.png"
  ],
  results: [
    "https://i.imgur.com/zZoQ79f.png",
    "https://i.imgur.com/0vS7j54.png",
    "https://i.imgur.com/2YiYHCs.png",
    "https://i.imgur.com/prDa1eI.png",
    "https://i.imgur.com/3QHMLjM.png",
    "https://i.imgur.com/329WGQ3.png",
    "https://i.imgur.com/YQ0WcJl.png",
    "https://i.imgur.com/Z8xfp6P.png",
    "https://i.imgur.com/m98nEsX.png",
    "https://i.imgur.com/rd5VA7g.png",
    "https://i.imgur.com/EWnTM0b.png",
    "https://i.imgur.com/5XJeDdk.png",
    "https://i.imgur.com/YgdPXgp.png",
    "https://i.imgur.com/9BHGfVS.png"
  ],
  featured: [
    "https://i.imgur.com/XYBHOoe.png",
    "https://i.imgur.com/lbGgVni.png",
    "https://i.imgur.com/FbaepOl.png",
    "https://i.imgur.com/noeNRSE.png",
    "https://i.imgur.com/Y0tuZAS.png",
    "https://i.imgur.com/qzSANhA.png",
    "https://i.imgur.com/w0DjFer.png",
    "https://i.imgur.com/55b2cgp.png",
    "https://i.imgur.com/5Mrf20T.png"
  ],
  lifestyle: [
    "https://i.imgur.com/XYBHOoe.png",
    "https://i.imgur.com/lbGgVni.png",
    "https://i.imgur.com/FbaepOl.png",
    "https://i.imgur.com/noeNRSE.png",
    "https://i.imgur.com/Y0tuZAS.png",
    "https://i.imgur.com/qzSANhA.png",
    "https://i.imgur.com/w0DjFer.png",
    "https://i.imgur.com/55b2cgp.png",
    "https://i.imgur.com/5Mrf20T.png"
  ]
};

export const QUIZ_QUESTIONS = [
  {
    id: 1,
    text: "Qual seu principal objetivo hoje?",
    options: ["Realçar minha beleza natural", "Rejuvenescimento facial", "Corrigir algo que me incomoda", "Apenas saber mais sobre os procedimentos"]
  },
  {
    id: 2,
    text: "Você já realizou algum procedimento estético antes?",
    options: ["Sim, já realizo regularmente", "Já fiz poucas vezes", "Nunca fiz nada", "Tenho medo de agulhas / dor"]
  },
  {
    id: 3,
    text: "O que mais te incomoda ao se olhar no espelho?",
    options: ["Olheiras ou olhar cansado", "Lábios finos ou sem formato", "Linhas de expressão (botox)", "Perda de contorno do rosto"]
  },
  {
    id: 4,
    text: "Para quando você planeja sua transformação?",
    options: ["O quanto antes", "Nos próximos 30 dias", "Estou apenas pesquisando", "Planejando para uma data especial"]
  }
];

export const DIFFERENTIATORS = [
  {
    icon: <Sparkles className="w-6 h-6 text-emerald-600" />,
    title: "Beleza Natural",
    desc: "Meu foco é realçar quem você é, sem exageros ou transformações artificiais."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-emerald-600" />,
    title: "Segurança Total",
    desc: "Utilizo apenas os melhores produtos do mundo, aprovados e com alta durabilidade."
  },
  {
    icon: <Heart className="w-6 h-6 text-emerald-600" />,
    title: "Atendimento Humanizado",
    desc: "Você não é apenas um paciente, é uma história. Sua avaliação é 100% personalizada."
  },
  {
    icon: <UserCheck className="w-6 h-6 text-emerald-600" />,
    title: "Experiência Própria",
    desc: "Domino as técnicas mais modernas para garantir o seu conforto e resultado impecável."
  }
];

export const STEPS = [
  {
    title: "Conexão via WhatsApp",
    desc: "Clique no botão e fale diretamente com minha equipe para tirar dúvidas iniciais."
  },
  {
    title: "Agendamento Simples",
    desc: "Escolhemos o melhor horário para você vir ao consultório sem pressa."
  },
  {
    title: "Avaliação Gratuita",
    desc: "Sentamos, conversamos e eu crio o seu plano de beleza personalizado e sem compromisso."
  }
];
