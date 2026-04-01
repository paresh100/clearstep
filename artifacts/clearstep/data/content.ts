import { Mood } from "@/context/AppContext";

export interface DailyContent {
  title: string;
  truth: string;
  reframe: string;
  action: string;
  reflect: string;
}

export interface MoodContent {
  message: string;
  reframe: string;
  nextAction: string;
}

export interface LibraryCategory {
  id: string;
  title: string;
  description: string;
  entries: LibraryEntry[];
}

export interface LibraryEntry {
  truth: string;
  reframe: string;
  action: string;
  reflect: string;
}

export const DAILY_RESETS: DailyContent[] = [
  {
    title: "Stop Waiting to Feel Ready",
    truth: "You are not confused. You are avoiding a decision.",
    reframe: "Clarity comes after movement, not before it.",
    action: "Write down the decision you keep delaying. Set a 10-minute timer and decide.",
    reflect: "What are you hoping will solve itself?",
  },
  {
    title: "The Loop Ends When You Act",
    truth: "Most stress is delayed decision-making.",
    reframe: "Action ends the loops that thought keeps feeding.",
    action: "Pick one thing you have been putting off. Do five minutes of it right now.",
    reflect: "What would you do today if you were not afraid of getting it wrong?",
  },
  {
    title: "You Are Not Behind",
    truth: "You are not behind. You are distracted.",
    reframe: "One focused hour beats three scattered ones every time.",
    action: "Close everything except the one thing that matters most. Work for 25 minutes.",
    reflect: "What would change if you gave today your full attention?",
  },
  {
    title: "Stop Negotiating With What You Know",
    truth: "You already know what needs to happen. You just do not want to do it.",
    reframe: "Discipline is choosing your future self over your current comfort.",
    action: "Name the hard thing you are negotiating around. Take the first step on it now.",
    reflect: "What truth are you currently choosing not to act on?",
  },
  {
    title: "Avoidance Makes It Bigger",
    truth: "Avoidance grows stress faster than action does.",
    reframe: "Doing a hard thing badly is still better than not doing it.",
    action: "Send the message. Make the call. Start the thing. Today.",
    reflect: "What have you been avoiding and why are you giving it that much power?",
  },
  {
    title: "Your Input Is Too High",
    truth: "Too much input is weakening your judgment.",
    reframe: "Quiet is where good thinking happens.",
    action: "No social media for the next two hours. Use that energy on one real task.",
    reflect: "What would you hear if you created more silence?",
  },
  {
    title: "You Do Not Need to Feel Ready",
    truth: "You do not need to feel ready. You need to move.",
    reframe: "Confidence is built through action, not through preparation.",
    action: "Start the project. Draft the email. Begin the conversation. Now.",
    reflect: "What are you waiting for permission to do?",
  },
  {
    title: "The Whole Plan Is Not Required",
    truth: "You do not need the full plan. You need the next step.",
    reframe: "Every long path is one step repeated.",
    action: "Define the single next action. Only that. Take it.",
    reflect: "What does the next honest step look like?",
  },
  {
    title: "Recovery Is Also Progress",
    truth: "Rest is not weakness. Strategic recovery is part of the work.",
    reframe: "You cannot pour from an empty vessel. Recovery keeps you effective.",
    action: "Protect two hours today that are genuinely yours. No obligations.",
    reflect: "What does your body or mind most need right now?",
  },
  {
    title: "You Are More Capable Than This Moment",
    truth: "Your worst day is not an accurate picture of who you are.",
    reframe: "This feeling is temporary. Your capacity is not.",
    action: "Do one thing today that the lowest version of you would not do.",
    reflect: "What would the strongest version of you choose right now?",
  },
];

export function getDailyContent(): DailyContent {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) /
      86400000
  );
  return DAILY_RESETS[dayOfYear % DAILY_RESETS.length];
}

export const MOOD_CONTENT: Record<Mood, MoodContent> = {
  stuck: {
    message: "You do not need a full plan right now.",
    reframe: "Movement creates energy. Waiting drains it.",
    nextAction: "Pick the smallest unfinished task and do five minutes only.",
  },
  stressed: {
    message: "Stress is a signal, not a sentence.",
    reframe: "Most stress is delayed decision-making. One decision relieves pressure.",
    nextAction: "Name the one thing causing the most stress. Address just that today.",
  },
  flat: {
    message: "Flat is a state, not a verdict.",
    reframe: "Energy follows action. Small wins build momentum.",
    nextAction: "Do one physical thing: walk, stretch, or move for ten minutes.",
  },
  angry: {
    message: "Anger often points at something real.",
    reframe: "Use the energy. Do not react from it.",
    nextAction: "Write what you are actually angry about. Be completely honest.",
  },
  tired: {
    message: "Tired means you have been doing something.",
    reframe: "Strategic rest is not quitting. It is maintaining your capacity.",
    nextAction: "Identify if this is physical or emotional exhaustion. Address the real cause.",
  },
  anxious: {
    message: "Anxiety is fear about something uncertain.",
    reframe: "You can act even while uncertain. Action reduces anxiety.",
    nextAction: "Name the specific fear. Ask: what is the most likely outcome?",
  },
  distracted: {
    message: "Distraction is a choice, even when it does not feel like one.",
    reframe: "Your attention is your most valuable asset. Protect it.",
    nextAction: "Close every tab and notification. Work on one thing for 20 minutes.",
  },
  overwhelmed: {
    message: "Overwhelm comes from trying to hold everything at once.",
    reframe: "You only need to handle what is directly in front of you.",
    nextAction: "Write every open task. Pick the most important one. Ignore the rest today.",
  },
  "low confidence": {
    message: "Low confidence is not evidence of inability.",
    reframe: "Confidence follows action. You build it by doing, not waiting.",
    nextAction: "Do one small thing you would normally avoid due to fear of failure.",
  },
  focused: {
    message: "You have clarity right now. Use it.",
    reframe: "Focused energy is rare. Do not waste it on low-priority work.",
    nextAction: "Work on your highest-value task for the next 90 minutes. No interruptions.",
  },
  strong: {
    message: "You are in a good place. Make it count.",
    reframe: "Strength creates capacity to do hard things. Use this window.",
    nextAction: "Tackle the thing you have been putting off because it is difficult.",
  },
};

export const EMERGENCY_CONTENT = [
  {
    grounding: "Stop trying to solve your whole life in this mood.",
    calming: "Put both feet on the ground. Unclench your jaw. Breathe slowly.",
    action: "Do not make any decisions right now. Rest for 60 seconds first.",
  },
  {
    grounding: "This moment is not permanent. You have been here before and moved past it.",
    calming: "Take three slow breaths. Shoulders down. Eyes forward.",
    action: "Name one thing you can control right now. Focus only on that.",
  },
  {
    grounding: "Your mind is in threat mode. That is survivable, not permanent.",
    calming: "Feel the weight of your body. You are physically safe.",
    action: "Drink water. Step outside for two minutes. Come back.",
  },
];

export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  {
    id: "confidence",
    title: "Confidence",
    description: "Rebuild belief in your own judgment and ability.",
    entries: [
      {
        truth: "Low confidence is not evidence of inability.",
        reframe: "Confidence is built by doing hard things, not by feeling ready.",
        action: "Do one thing today you would normally avoid due to self-doubt.",
        reflect: "Where have you succeeded in the past when you doubted yourself?",
      },
      {
        truth: "Other people are not as focused on your failures as you think.",
        reframe: "Most people are too busy with their own insecurity to judge yours.",
        action: "Share something you have been holding back out of fear of judgment.",
        reflect: "What would you attempt if failure had no witnesses?",
      },
    ],
  },
  {
    id: "discipline",
    title: "Discipline",
    description: "Build the habit of doing what needs to be done.",
    entries: [
      {
        truth: "Motivation is not reliable. Systems are.",
        reframe: "Discipline is choosing your future self over your current comfort.",
        action: "Identify one habit that would change your results. Do it once today.",
        reflect: "What would consistent action over 90 days change for you?",
      },
      {
        truth: "You are not lazy. You are avoiding something that feels hard.",
        reframe: "Every time you act against resistance, you become more capable of it.",
        action: "Start the hard thing. Do not wait for motivation.",
        reflect: "What would your most disciplined self do with this exact day?",
      },
    ],
  },
  {
    id: "focus",
    title: "Focus",
    description: "Cut the noise and direct your energy where it counts.",
    entries: [
      {
        truth: "You are not overwhelmed by the work. You are overwhelmed by the noise.",
        reframe: "One clear priority is more powerful than ten scattered tasks.",
        action: "Identify your single most important task. Work on only that for 45 minutes.",
        reflect: "What would you accomplish if you cut your input by half?",
      },
      {
        truth: "Checking your phone is a habit, not a necessity.",
        reframe: "Protecting your attention is protecting your output.",
        action: "Put your phone in another room for two hours and see what happens.",
        reflect: "How many hours per week do you give away without noticing?",
      },
    ],
  },
  {
    id: "burnout",
    title: "Burnout",
    description: "Recover capacity without guilt.",
    entries: [
      {
        truth: "Burnout is not weakness. It is a system running without maintenance.",
        reframe: "Recovery is a requirement, not a reward.",
        action: "Block two hours today that are completely unscheduled. Use them as you need.",
        reflect: "When did you last do something that genuinely restored you?",
      },
      {
        truth: "Saying yes to everything is saying no to your best work.",
        reframe: "Protecting your energy is not selfish. It is the work.",
        action: "Remove one commitment from this week that is draining more than it gives.",
        reflect: "What boundary would most improve how you function?",
      },
    ],
  },
  {
    id: "anxiety",
    title: "Anxiety Reset",
    description: "Interrupt spiraling and return to ground.",
    entries: [
      {
        truth: "Anxiety is fear about uncertain future events. Most never happen.",
        reframe: "You cannot solve tomorrow in today's state of mind.",
        action: "Write the specific fear. Write the most realistic outcome. Act on that.",
        reflect: "How often do your worst-case fears actually happen?",
      },
      {
        truth: "Catastrophizing is a habit, not a prediction.",
        reframe: "Your brain is designed to find threats. It is not always right.",
        action: "Name the one thing you can control right now. Take one step on it.",
        reflect: "What would a calm version of you think about this situation?",
      },
    ],
  },
  {
    id: "starting-over",
    title: "Starting Over",
    description: "Find traction when everything feels like zero.",
    entries: [
      {
        truth: "Starting over is not failure. It is a redirection.",
        reframe: "Every skill and experience you have comes with you.",
        action: "Write three things that are still working in your life right now.",
        reflect: "What does this setback make possible that the previous path did not?",
      },
      {
        truth: "The ground feels unstable because you are in between things.",
        reframe: "Uncertainty is the space where new things become possible.",
        action: "Name one small concrete step you can take today toward what you want.",
        reflect: "Who have you become through this difficulty?",
      },
    ],
  },
  {
    id: "hard-decisions",
    title: "Hard Decisions",
    description: "Move through the decisions you keep avoiding.",
    entries: [
      {
        truth: "You are not confused. You are afraid of the consequences of being clear.",
        reframe: "Delayed decisions cost more than wrong ones.",
        action: "Set a 10-minute timer. Write out both options and their actual consequences.",
        reflect: "Which option would you choose if you were not afraid?",
      },
      {
        truth: "Waiting for certainty is another form of avoidance.",
        reframe: "Good enough information plus action beats perfect information never acted on.",
        action: "Make the decision. You can course-correct from movement.",
        reflect: "What are you actually trying to protect by not deciding?",
      },
    ],
  },
  {
    id: "letting-go",
    title: "Letting Go",
    description: "Release what is keeping you from moving forward.",
    entries: [
      {
        truth: "Holding on to what does not work does not make it work.",
        reframe: "Letting go is not giving up. It is accepting what is real.",
        action: "Identify what you are holding on to that is no longer serving you. Name it.",
        reflect: "What would become possible if you stopped carrying this?",
      },
      {
        truth: "You cannot fully commit to the new while defending the old.",
        reframe: "Energy spent on the past is not available for the future.",
        action: "Write a single paragraph about what you are releasing. Do not edit it.",
        reflect: "What version of yourself is waiting on the other side of this?",
      },
    ],
  },
  {
    id: "self-respect",
    title: "Self-Respect",
    description: "Rebuild the standard you hold for yourself.",
    entries: [
      {
        truth: "You cannot respect yourself and continually abandon your own standards.",
        reframe: "Every commitment you keep with yourself builds trust in yourself.",
        action: "Make one commitment to yourself today. Keep it.",
        reflect: "What behavior would you stop immediately if you truly respected yourself?",
      },
      {
        truth: "People treat you the way you show them it is acceptable to treat you.",
        reframe: "Self-respect is not arrogance. It is clarity about what you will accept.",
        action: "Name one boundary you have been avoiding enforcing. Take one step toward it.",
        reflect: "What would change if you treated yourself the way you treat people you respect?",
      },
    ],
  },
  {
    id: "heartbreak",
    title: "Heartbreak",
    description: "Process loss without losing yourself.",
    entries: [
      {
        truth: "Grief is real. Pretending otherwise just delays it.",
        reframe: "Feeling the loss means it mattered. That is not weakness.",
        action: "Give yourself 20 minutes to feel it fully. Then get up and do one small thing.",
        reflect: "What did this relationship teach you about what you actually need?",
      },
      {
        truth: "You will not always feel this way, even though it feels permanent.",
        reframe: "Pain is part of the process. It does not mean you are broken.",
        action: "Reach out to one person who makes you feel safe today.",
        reflect: "What part of yourself do you want to recover or protect going forward?",
      },
    ],
  },
];
