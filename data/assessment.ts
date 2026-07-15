export type Domain =
  | "energy"
  | "sleep"
  | "stress"
  | "stamina"
  | "focus"
  | "digestion"
  | "discipline";

export const domainLabels: Record<Domain, string> = {
  energy: "Energy",
  sleep: "Sleep",
  stress: "Stress & Recovery",
  stamina: "Stamina & Movement",
  focus: "Focus",
  digestion: "Digestion",
  discipline: "Routine Discipline"
};

export type Option = { label: string; score: number };

export type Question = {
  id: string;
  domain: Domain | "goal";
  prompt: string;
  hint?: string;
  options: Option[];
};

/**
 * Educational self-assessment structure inspired by common wellbeing survey
 * patterns: frequency-based items, multiple domains and 0-100 transformed scores.
 */
export const questions: Question[] = [
  {
    id: "goal",
    domain: "goal",
    prompt: "What do you most want to improve right now?",
    hint: "This routes your result. It is not scored.",
    options: [
      { label: "Men's energy & stamina", score: 0 },
      { label: "Everyday vitality & balance", score: 1 },
      { label: "Women's metabolic rhythm", score: 2 },
      { label: "Mineral strength & grounding", score: 3 },
      { label: "Just exploring", score: 4 }
    ]
  },
  {
    id: "energy-morning",
    domain: "energy",
    prompt: "In the first hour after waking, how charged do you feel?",
    options: [
      { label: "Exhausted — I drag myself up", score: 0 },
      { label: "Sluggish most mornings", score: 1 },
      { label: "Okay after some time", score: 2 },
      { label: "Mostly fresh", score: 3 },
      { label: "Fully charged", score: 4 }
    ]
  },
  {
    id: "energy-crash",
    domain: "energy",
    prompt: "How often does your energy crash in the afternoon?",
    options: [
      { label: "Every day", score: 0 },
      { label: "Most days", score: 1 },
      { label: "A few times a week", score: 2 },
      { label: "Rarely", score: 3 },
      { label: "Almost never", score: 4 }
    ]
  },
  {
    id: "sleep-quality",
    domain: "sleep",
    prompt: "How would you rate your sleep quality over the last month?",
    options: [
      { label: "Poor — broken and light", score: 0 },
      { label: "Below average", score: 1 },
      { label: "Average", score: 2 },
      { label: "Good", score: 3 },
      { label: "Deep and restorative", score: 4 }
    ]
  },
  {
    id: "sleep-hours",
    domain: "sleep",
    prompt: "How many hours do you actually sleep on a typical night?",
    options: [
      { label: "Under 5", score: 0 },
      { label: "5–6", score: 1 },
      { label: "6–7", score: 2 },
      { label: "7–8", score: 4 },
      { label: "More than 9", score: 3 }
    ]
  },
  {
    id: "stress-load",
    domain: "stress",
    prompt: "How often does stress feel bigger than your capacity to handle it?",
    options: [
      { label: "Daily", score: 0 },
      { label: "Most days", score: 1 },
      { label: "Some days", score: 2 },
      { label: "Occasionally", score: 3 },
      { label: "Rarely or never", score: 4 }
    ]
  },
  {
    id: "stress-unwind",
    domain: "stress",
    prompt: "At night, how easily can you switch off and unwind?",
    options: [
      { label: "My mind never stops", score: 0 },
      { label: "It takes hours", score: 1 },
      { label: "Depends on the day", score: 2 },
      { label: "Usually within a while", score: 3 },
      { label: "Easily", score: 4 }
    ]
  },
  {
    id: "stamina-drain",
    domain: "stamina",
    prompt: "How often do everyday tasks leave you physically drained?",
    options: [
      { label: "Constantly", score: 0 },
      { label: "Often", score: 1 },
      { label: "Sometimes", score: 2 },
      { label: "Rarely", score: 3 },
      { label: "Never — I have reserves", score: 4 }
    ]
  },
  {
    id: "stamina-movement",
    domain: "stamina",
    prompt: "How many days a week do you get 30+ minutes of real movement?",
    options: [
      { label: "None", score: 0 },
      { label: "1–2 days", score: 1 },
      { label: "3–4 days", score: 3 },
      { label: "5+ days", score: 4 },
      { label: "It varies wildly", score: 2 }
    ]
  },
  {
    id: "focus-fog",
    domain: "focus",
    prompt: "How often does brain fog get in the way of your work?",
    options: [
      { label: "Every day", score: 0 },
      { label: "Most days", score: 1 },
      { label: "A few times a week", score: 2 },
      { label: "Rarely", score: 3 },
      { label: "Almost never", score: 4 }
    ]
  },
  {
    id: "digestion-comfort",
    domain: "digestion",
    prompt: "How often do you feel bloated, heavy or uncomfortable after meals?",
    options: [
      { label: "After most meals", score: 0 },
      { label: "Daily", score: 1 },
      { label: "A few times a week", score: 2 },
      { label: "Occasionally", score: 3 },
      { label: "Rarely or never", score: 4 }
    ]
  },
  {
    id: "discipline-consistency",
    domain: "discipline",
    prompt: "How consistent are your daily anchors — meal times, sleep times, movement?",
    options: [
      { label: "No fixed pattern at all", score: 0 },
      { label: "Mostly chaotic", score: 1 },
      { label: "Some structure", score: 2 },
      { label: "Fairly consistent", score: 3 },
      { label: "Locked in", score: 4 }
    ]
  },
  {
    id: "discipline-followthrough",
    domain: "discipline",
    prompt: "When you start a new routine, how long does it usually survive?",
    options: [
      { label: "A few days", score: 0 },
      { label: "About a week", score: 1 },
      { label: "A few weeks", score: 2 },
      { label: "A couple of months", score: 3 },
      { label: "It becomes permanent", score: 4 }
    ]
  }
];

export const routineAdvice: Record<Domain, { title: string; tip: string }> = {
  energy: {
    title: "Rebuild your mornings",
    tip: "Get sunlight within 30 minutes of waking and delay caffeine by 60–90 minutes. Energy is built at the start of the day, not rescued in the afternoon."
  },
  sleep: {
    title: "Anchor your sleep window",
    tip: "Fix your wake time first — same time every day, including weekends. A consistent wake anchor does more than any supplement can."
  },
  stress: {
    title: "Create a shutdown ritual",
    tip: "Give your day a defined end: 10 minutes of slow breathing, a walk, or writing tomorrow's list. Recovery is a practice, not an accident."
  },
  stamina: {
    title: "Train your baseline",
    tip: "Start with 30 minutes of brisk walking daily before anything ambitious. Stamina compounds from boring consistency, not intense bursts."
  },
  focus: {
    title: "Protect one deep block",
    tip: "Reserve one 90-minute distraction-free block daily. Brain fog often reflects fragmented attention, poor sleep and skipped meals stacking up."
  },
  digestion: {
    title: "Slow your largest meal",
    tip: "Eat your biggest meal without a screen, chew properly, and take a 10-minute walk after. Digestion sets the ceiling on daily energy."
  },
  discipline: {
    title: "Shrink the routine",
    tip: "Cut your routine to something you can do on your worst day. A 5-minute practice kept daily beats a 60-minute plan abandoned weekly."
  }
};

export type SystemMatch = {
  title: string;
  copy: string;
  href: string;
  cta: string;
  available: boolean;
};

export function matchSystem(goalIndex: number, weakest: Domain): SystemMatch {
  if (goalIndex === 0) {
    return {
      title: "Vitora Ready — Men's Vitality System",
      copy: "Vitora Ready is built for men's daily energy, stamina and wellness. Available now, designed to be practised daily alongside the routine work below.",
      href: "/products/vitora-ready",
      cta: "View Vitora Ready",
      available: true
    };
  }
  if (goalIndex === 2) {
    return {
      title: "Women's Vitality System",
      copy: "The Women's Metabolic Hormone Rhythm system is in development. Join the early list — and start with the routine work below, which matters regardless of any formula.",
      href: "/systems/womens-vitality",
      cta: "View the system",
      available: false
    };
  }
  if (goalIndex === 3) {
    return {
      title: "Mineral Vitality System",
      copy: "Vitora Shilajit is planned around purity, provenance and testing documentation. Until it ships, your fastest gains are in the routine work below.",
      href: "/systems/mineral-vitality",
      cta: "View the system",
      available: false
    };
  }
  if (weakest === "energy" || weakest === "stamina") {
    return {
      title: "Vitora Ready — Men's Vitality System",
      copy: "Your profile points at energy and stamina. If that fits you, Vitora Ready is the available system built for exactly this — used alongside the routine work below.",
      href: "/products/vitora-ready",
      cta: "View Vitora Ready",
      available: true
    };
  }
  return {
    title: "Daily Core — Daily Vitality System",
    copy: "Your profile points to broad everyday wellbeing. Daily Core is the available unisex system for steady energy, balance and resilience, designed to sit alongside the routine work below.",
    href: "/products/daily-core",
    cta: "View Daily Core",
    available: true
  };
}

export function scoreLevel(score: number): { name: string; note: string } {
  if (score < 40)
    return {
      name: "Depleted",
      note: "Your reserves are running low across several domains. Small, boring, daily repairs first — nothing heroic."
    };
  if (score < 60)
    return {
      name: "Rebuilding",
      note: "There is a base here, but it leaks. Fixing your two weakest domains would change how every day feels."
    };
  if (score < 80)
    return {
      name: "Steady",
      note: "A solid foundation with clear next steps. Consistency in your weakest domains is the multiplier now."
    };
  return {
    name: "Strong",
    note: "Your system is working. Protect it — the risk at this level is complacency, not capacity."
  };
}
