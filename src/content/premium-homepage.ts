import type { SiteLanguage } from "@/lib/language";

const en = {
  skip: "Skip to content",
  hero: {
    headline: "Languages for", focus: "you and your team.",
    body: "Practice with a teacher in live classes built around your next trip, job interview or client meeting.",
    learners: "For learners", companies: "For companies",
    languages: ["English", "Spanish", "French", "Portuguese"],
    caption: "Where our learners work",
  },
  business: {
    title: "What does your team need to say?",
    body: "Bring us the client call, the presentation or the negotiation your team needs to handle. We’ll build a program around it.",
    points: [
      ["Group people by level and role", "Start with a language assessment, then plan groups and schedules around the work each person does."],
      ["Rehearse real conversations", "A teacher plays the client, asks follow-up questions and helps your team find a more natural way to respond."],
      ["See how your team is doing", "Follow attendance, progress and teacher feedback. Use them to decide what each group should practice next."],
    ],
    action: "Request a proposal", more: "Business services",
    alt: "A team discussing a presentation in a city office",
    serviceTitle: "Working across borders?",
    services: ["Translation", "Localization", "Live interpreting"],
  },
  programs: {
    label: "Our programs", title: "What brings you here?", all: "Compare programs",
    previous: "Previous program", next: "Next program",
    descriptions: [
      "Build a foundation for work, travel and daily life with live lessons for adults.",
      "Get more time to speak in private conversations with a teacher.",
      "Practice the exam format, work against the clock and get specific feedback.",
      "Help young learners build confidence with activities designed for their age.",
    ],
  },
  method: {
    title: "What would you say?",
    body: "Choose a conversation you want to practice. Your teacher plays the other person, gives you feedback and uses Langia TailorED to plan your next lesson.",
    action: "How we teach", label: "Try a lesson", level: "Business English · B1",
    prompt: "Your client needs a delivery date. You have to check with the team first. How do you set a clear expectation?",
    feedback: [
      "The client still needs a time. Tell them exactly when you’ll follow up.",
      "Exactly. You’ve promised a specific update without committing to a delivery date you can’t confirm.",
      "“Should” suggests a date the team hasn’t confirmed. Offer a time for an update instead.",
    ],
    again: "Try again", good: "Nice work", improve: "Try another answer",
    listening: "In class, you’ll also hear different accents and practice asking for clarification when you miss a detail.",
  },
  faq: {
    title: "Good to know", label: "Common questions", cta: "Talk to us",
    items: [
      ["Which program is right for me?", "Choose Langia Online for step-by-step lessons, Talkin’ Club for conversation or Test Prep for an exam. Kids & Teens offers classes for younger learners."],
      ["How do I get my team started?", "Tell us how many people are involved, which languages they need and when they use them. We’ll propose a format, schedule and budget for your team."],
      ["Which languages do you teach?", "We offer English, Spanish, French and Portuguese. Ask us which formats and times are available for your language."],
      ["Who teaches the classes?", "A teacher leads every class and gives you feedback. Our AI-assisted platform helps the teacher prepare lessons and personalize practice between sessions."],
      ["Do you offer in-person training?", "Corporate programs can be online, on-site or hybrid, depending on location, group size and availability."],
    ],
  },
  closing: {title: "Let’s talk about your goals.", contact: "Get in touch", level: "Find your level"},
};

export type PremiumHomeCopy = typeof en;

const es: PremiumHomeCopy = {
  skip: "Saltar al contenido",
  hero: {
    headline: "Idiomas para", focus: "ti y tu equipo.",
    body: "En clases en vivo, tu profesor te ayuda a prepararte para un viaje, una entrevista de trabajo o una reunión con clientes.",
    learners: "Para ti", companies: "Para empresas",
    languages: ["Inglés", "Español", "Francés", "Portugués"],
    caption: "Dónde trabajan nuestros estudiantes",
  },
  business: {
    title: "¿Qué necesita comunicar tu equipo?",
    body: "Cuéntanos qué llamadas, presentaciones o negociaciones tiene tu equipo por delante. Diseñamos el programa a partir de esas situaciones.",
    points: [
      ["Grupos por nivel y función", "Evaluamos el nivel de cada persona y organizamos los grupos y horarios según las necesidades de su cargo."],
      ["Práctica con situaciones reales", "El profesor interpreta al cliente, hace preguntas y ayuda a tu equipo a responder con más naturalidad."],
      ["Seguimiento del progreso", "Revisa la asistencia, los avances y los comentarios del profesor para decidir qué debe practicar cada grupo."],
    ],
    action: "Solicitar propuesta", more: "Servicios corporativos",
    alt: "Un equipo conversa sobre una presentación en la oficina",
    serviceTitle: "¿Trabajas con otros mercados?",
    services: ["Traducción", "Localización", "Interpretación en vivo"],
  },
  programs: {
    label: "Nuestros programas", title: "¿Qué quieres lograr?", all: "Comparar programas",
    previous: "Programa anterior", next: "Siguiente programa",
    descriptions: [
      "Clases en vivo para adultos que quieren desenvolverse mejor en el trabajo, de viaje y en el día a día.",
      "Gana fluidez con conversaciones privadas y correcciones de tu profesor.",
      "Practica con el formato y los tiempos de tu examen y recibe comentarios específicos.",
      "Actividades pensadas para que niños y adolescentes se animen a hablar a su ritmo.",
    ],
  },
  method: {
    title: "¿Qué dirías tú?",
    body: "Elige una conversación que quieras practicar en clase. Tu profesor hace el papel de la otra persona, te da sugerencias y usa Langia TailorED para preparar la siguiente clase.",
    action: "Cómo enseñamos", label: "Prueba una clase", level: "Inglés de negocios · B1",
    prompt: "Un cliente te pide una fecha de entrega. Primero debes consultar con tu equipo. ¿Cómo le aclaras qué puede esperar?",
    feedback: [
      "Falta un plazo concreto. Indica a qué hora volverás a comunicarte.",
      "Exacto. Te comprometes a dar una respuesta a una hora concreta sin prometer una fecha de entrega que aún no conoces.",
      "Con “should” sugieres una fecha que el equipo aún no ha confirmado. Mejor indica a qué hora darás una respuesta.",
    ],
    again: "Volver a intentar", good: "¡Muy bien!", improve: "Prueba otra opción",
    listening: "En clase también escucharás distintos acentos y practicarás cómo pedir una aclaración si se te escapa algún detalle.",
  },
  faq: {
    title: "Antes de empezar", label: "Preguntas frecuentes", cta: "Hablemos",
    items: [
      ["¿Qué programa me conviene?", "Elige Langia Online para avanzar por niveles, Talkin’ Club para practicar conversación o Test Prep para preparar un examen. Para niños y adolescentes tenemos Kids & Teens."],
      ["¿Cómo inscribo a mi equipo?", "Cuéntanos cuántas personas son, qué idiomas necesitan y cuándo los usan. Te proponemos un formato, un horario y un presupuesto para tu equipo."],
      ["¿Qué idiomas enseñan?", "Ofrecemos inglés, español, francés y portugués. Consulta los formatos y horarios disponibles para tu idioma."],
      ["¿Quién dicta las clases?", "Un profesor dirige cada clase y te da retroalimentación. Nuestra plataforma usa IA para ayudarle a preparar las clases y personalizar la práctica."],
      ["¿Tienen clases presenciales?", "Los programas corporativos pueden ser virtuales, presenciales o híbridos según la ubicación, el tamaño del grupo y la disponibilidad."],
    ],
  },
  closing: {title: "Hablemos de tus objetivos.", contact: "Contáctanos", level: "Conoce tu nivel"},
};

const pt: PremiumHomeCopy = {
  skip: "Ir para o conteúdo",
  hero: {
    headline: "Idiomas para", focus: "você e sua equipe.",
    body: "Nas aulas ao vivo, seu professor ajuda você a se preparar para uma viagem, uma entrevista de emprego ou uma reunião com clientes.",
    learners: "Para você", companies: "Para empresas",
    languages: ["Inglês", "Espanhol", "Francês", "Português"],
    caption: "Onde nossos alunos trabalham",
  },
  business: {
    title: "O que sua equipe precisa comunicar?",
    body: "Conte como são as ligações, apresentações ou negociações da sua equipe. Criamos o programa a partir dessas situações.",
    points: [
      ["Turmas por nível e função", "Avaliamos o nível de cada pessoa e organizamos as turmas e os horários de acordo com as necessidades de cada função."],
      ["Prática com situações reais", "O professor faz o papel do cliente, faz perguntas e ajuda sua equipe a responder com mais naturalidade."],
      ["Acompanhamento do progresso", "Confira a frequência, o progresso e as observações do professor para decidir o que cada turma precisa praticar."],
    ],
    action: "Solicitar proposta", more: "Serviços corporativos",
    alt: "Uma equipe conversa sobre uma apresentação no escritório",
    serviceTitle: "Atua em outros mercados?",
    services: ["Tradução", "Localização", "Interpretação ao vivo"],
  },
  programs: {
    label: "Nossos programas", title: "O que você quer alcançar?", all: "Comparar programas",
    previous: "Programa anterior", next: "Próximo programa",
    descriptions: [
      "Aulas ao vivo para adultos que querem se comunicar melhor no trabalho, em viagens e no dia a dia.",
      "Ganhe fluência em conversas individuais com um professor.",
      "Pratique no formato e no tempo da prova e receba orientações específicas.",
      "Atividades que ajudam crianças e adolescentes a falar com confiança em cada fase.",
    ],
  },
  method: {
    title: "O que você diria?",
    body: "Escolha uma conversa que queira praticar na aula. Seu professor faz o papel da outra pessoa, dá dicas e usa o Langia TailorED para planejar a próxima aula.",
    action: "Como ensinamos", label: "Experimente uma aula", level: "Inglês para negócios · B1",
    prompt: "Seu cliente quer saber a data de entrega. Você precisa consultar a equipe primeiro. Como deixar claro o que ele pode esperar?",
    feedback: [
      "Falta um prazo. Diga exatamente quando você vai dar um retorno.",
      "Isso mesmo. Você se compromete a dar um retorno em um horário específico sem prometer uma data de entrega que ainda não pode confirmar.",
      "“Should” sugere uma data que a equipe ainda não confirmou. Diga a que horas você vai dar um retorno.",
    ],
    again: "Tentar novamente", good: "Muito bem!", improve: "Tente outra opção",
    listening: "Nas aulas você também vai ouvir diferentes sotaques e praticar como pedir esclarecimentos quando perder algum detalhe.",
  },
  faq: {
    title: "Antes de começar", label: "Perguntas frequentes", cta: "Fale conosco",
    items: [
      ["Qual programa combina comigo?", "Escolha o Langia Online para avançar por níveis, o Talkin’ Club para praticar conversação ou o Test Prep para se preparar para uma prova. Para crianças e adolescentes, temos o Kids & Teens."],
      ["Como inscrevo minha equipe?", "Informe o número de pessoas, os idiomas necessários e em que situações serão usados. Vamos sugerir um formato, um cronograma e um orçamento para a equipe."],
      ["Quais idiomas vocês ensinam?", "Oferecemos inglês, espanhol, francês e português. Consulte os formatos e horários disponíveis para o seu idioma."],
      ["Quem dá as aulas?", "Um professor conduz cada aula e dá feedback. Nossa plataforma usa IA para ajudar o professor a planejar as aulas e personalizar a prática."],
      ["Há aulas presenciais?", "Os programas corporativos podem ser online, presenciais ou híbridos, dependendo da localização, do tamanho da turma e da disponibilidade."],
    ],
  },
  closing: {title: "Vamos falar das suas metas?", contact: "Entre em contato", level: "Descubra seu nível"},
};

export const premiumHomepageContent: Record<SiteLanguage, PremiumHomeCopy> = {en, es, pt};
