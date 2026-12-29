// All the text on the site. Edit here; the page lays it out.

export const site = {
  name: "Jorge Montalvo",
  title: "Jorge Montalvo · Machine learning for power markets",
  description:
    "Senior ML engineer and quant researcher in Brussels. Forecasting, battery optimization and algorithmic trading for short-term power markets, and the AI platforms behind them.",
  email: "montalvoj94@gmail.com",
  cv: "/assets/pdf/montalvo_cv.pdf",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jmontalvo94/" },
    { label: "GitHub", href: "https://github.com/jmontalvo94" },
  ],
};

export const hero = {
  lead: "Senior ML engineer and quant researcher in Brussels. I build models that forecast, optimize and trade short-term power, and the AI platforms that take them to production.",
};

export const focus = [
  {
    name: "Forecasting",
    body: "Trading signals for day-ahead, intraday and imbalance markets in France, Germany, Belgium and the Netherlands.",
  },
  {
    name: "Optimization",
    body: "Deciding under uncertainty when batteries and other flexible assets should charge, discharge or wait.",
  },
  {
    name: "AI platforms",
    body: "MLOps that takes quants from experiment to production, and LLM agents that support the research loop.",
  },
];

export const work = [
  {
    years: "2026 – now",
    org: "ENGIE",
    place: "Brussels",
    role: "Senior Machine Learning Engineer, Quant Researcher",
    body: "Quant research for the power trading desk, and the MLOps and agentic AI platform the quants work on.",
  },
  {
    years: "2023 – 2025",
    org: "Centrica",
    place: "Antwerp",
    role: "Research Engineer",
    body: "Demand response for virtual power plants, with control that scales across homes with EVs, heat pumps, solar and batteries.",
  },
  {
    years: "2022",
    org: "Solario",
    place: "Monterrey",
    role: "Machine Learning Engineer",
    body: "Load and price forecasting, and risk-aware power procurement for the Mexican wholesale market.",
  },
  {
    years: "2019 – 2021",
    org: "Ea Energianalyse",
    place: "Copenhagen",
    role: "Student Assistant",
    body: "Energy system and climate policy modelling with mathematical optimization.",
  },
  {
    years: "2017 – 2019",
    org: "NERA Economic Consulting",
    place: "Mexico City",
    role: "Associate Analyst",
    body: "Power system modelling to forecast natural gas demand for Mexico's energy regulator.",
  },
];

export const paper = {
  venue: "RL4RealLife Workshop, NeurIPS 2022",
  title: "Multi-Agent Reinforcement Learning for Fast-Timescale Demand Response",
  authors: ["V.\u00a0Mai", "P.\u00a0Maisonneuve", "T.\u00a0Zhang", "J.\u00a0Montalvo", "L.\u00a0Paull", "A.\u00a0Lesage-Landry"],
  me: "J.\u00a0Montalvo",
  body: "Renewables make the grid's supply swing within seconds. We train decentralized agents that coordinate air conditioners to absorb those swings, and the policy scales to arbitrary numbers of houses where classical methods fail.",
  links: [
    { label: "Read the paper", href: "https://drive.google.com/file/d/1ZY__smdhekV-StirvwlA4HjT-qi6X1n2/view" },
    { label: "NeurIPS page", href: "https://neurips.cc/virtual/2022/58386" },
  ],
};

export const projects = [
  {
    year: "2024",
    name: "CityLearn",
    body: "Collaboration with Zoltan Nagy (UT Austin) on an open source reinforcement learning environment for building energy coordination.",
    link: { label: "Website", href: "https://www.citylearn.net/index.html" },
  },
  {
    year: "2021",
    name: "Bayesian physics-informed neural networks",
    body: "Uncertainty estimates for the swing equation, with MCMC and variational inference in NumPyro and JAX.",
    link: { label: "Code", href: "https://github.com/jmontalvo94/ml4ps" },
  },
  {
    year: "2021",
    name: "Learning to run a power network",
    body: "DQN and DDQN agents that operate a 14-node grid, based on the NeurIPS 2020 challenge.",
    link: { label: "Code", href: "https://github.com/jmontalvo94/02456_l2rpn" },
  },
];

export const about = {
  title: "¡Hola!",
  paragraphs: [
    "My work on energy has taken me through Mexico, Germany, Denmark and Belgium. I studied sustainable energy at DTU in Denmark, and mechanical and electrical engineering at Tecnológico de Monterrey.",
    "From 2022 to 2025 I was Programs Vice Chair at Climate Change AI, where I led the Power Systems Working Group. I also review for the PMAPS and PSCC power systems conferences.",
    "I'm always happy to talk about power markets, storage, reinforcement learning and AI agents, in Spanish, English or some German.",
  ],
};
