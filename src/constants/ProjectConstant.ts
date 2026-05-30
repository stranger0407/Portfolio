export interface ProjectItem {
  title: string;
  desc: string;
  technology: string[];
  github?: string;
  live?: string;
}

export const projects: ProjectItem[] = [
  {
    github: "https://github.com/stranger0407/neetpg-platform",
    live: "https://neetpg-one.vercel.app/",
    title: "NEET PG Platform",
    desc: "Production-ready full-stack NEET PG practice platform with JWT authentication, topic-wise content delivery, and exam workflows. Built with Spring Boot APIs and validated end-to-end through Postman.",
    technology: ["JAVA 17", "SPRING BOOT", "JPA/HIBERNATE", "JWT", "POSTGRESQL", "REACT"],
  },
  {
    title: "ConflictView",
    desc: "Real-time data tracking platform with Spring Boot REST APIs and WebSocket updates to an Angular dashboard, enabling instant insights without polling.",
    technology: ["JAVA 17", "SPRING BOOT", "WEBSOCKET", "ANGULAR", "POSTGRESQL"],
  },
  {
    github: "https://github.com/stranger0407/Ecommerce",
    live: "https://ecommerce-three-ruby-yrdj6u0e0e.vercel.app/",
    title: "Ecommerce Platform",
    desc: "End-to-end ecommerce backend with authentication, product management, cart, and order processing. Built with Spring Boot and JPA/Hibernate on MySQL with structured validation and error handling.",
    technology: ["JAVA 17", "SPRING BOOT", "JPA/HIBERNATE", "MYSQL", "TYPESCRIPT", "JWT"],
  },
  {
    title: "Mithila Rachna Sangraha",
    desc: "Digital archive for Maithili literature across eras with multilingual content rendering, poet-wise navigation, and filter-based discovery using a reusable React component architecture.",
    technology: ["REACT", "VITE", "REACT ROUTER", "JAVASCRIPT"],
  },
  {
    github: "https://github.com/stranger0407/Financehub",
    live: "https://financehub-gamma.vercel.app/",
    title: "FinPulse – Financial News Aggregator",
    desc: "Premium financial news aggregator with real-time market tickers for equities, crypto, and commodities. Includes multi-source aggregation, smart filters, and instant search.",
    technology: ["REACT", "TYPESCRIPT", "TAILWIND CSS", "VITE", "REACT QUERY"],
  },
  {
    github: "https://github.com/stranger0407/ocr-pdf-studio",
    title: "OCR PDF Studio",
    desc: "Local web app that converts scanned PDFs into searchable documents using Tesseract OCR, Ghostscript, and OCRmyPDF with a fast React + FastAPI stack.",
    technology: ["REACT", "PYTHON", "FASTAPI", "TESSERACT OCR"],
  },
];
