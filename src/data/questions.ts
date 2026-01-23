
import type { Question, Option } from '../types';

export const YEAR_LEVELS = [
  "Incoming Student (Senior High/Freshman)",
  "1st Year College",
  "2nd Year College",
  "3rd Year College",
  "4th Year College",
  "Fresh Graduate",
  "Career Shifter"
];

// Helper to generate standard Likert options
const createLikertOptions = (
  type: 'agreement' | 'interest' | 'importance', 
  traitKey: string,
  questionId: number
): Option[] => {
  const options = [];
  
  if (type === 'agreement') {
    options.push(
      { id: `${questionId}a`, text: "Strongly disagree", value: `${traitKey}_Score=1` },
      { id: `${questionId}b`, text: "Disagree", value: `${traitKey}_Score=2` },
      { id: `${questionId}c`, text: "Neutral", value: `${traitKey}_Score=3` },
      { id: `${questionId}d`, text: "Agree", value: `${traitKey}_Score=4` },
      { id: `${questionId}e`, text: "Strongly agree", value: `${traitKey}_Score=5` }
    );
  } else if (type === 'interest') {
    options.push(
      { id: `${questionId}a`, text: "Strongly dislike", value: `${traitKey}_Interest=1` },
      { id: `${questionId}b`, text: "Dislike", value: `${traitKey}_Interest=2` },
      { id: `${questionId}c`, text: "Not sure", value: `${traitKey}_Interest=3` },
      { id: `${questionId}d`, text: "Like", value: `${traitKey}_Interest=4` },
      { id: `${questionId}e`, text: "Strongly like", value: `${traitKey}_Interest=5` }
    );
  } else if (type === 'importance') {
    options.push(
      { id: `${questionId}a`, text: "Not important", value: `${traitKey}_Value=1` },
      { id: `${questionId}b`, text: "Slightly important", value: `${traitKey}_Value=2` },
      { id: `${questionId}c`, text: "Somewhat important", value: `${traitKey}_Value=3` },
      { id: `${questionId}d`, text: "Important", value: `${traitKey}_Value=4` },
      { id: `${questionId}e`, text: "Very important", value: `${traitKey}_Value=5` }
    );
  }
  return options;
};

export const QUESTIONS: Question[] = [
  // --- Section 1: Self-Description (Personality & Preferences) ---
  {
    id: 1,
    text: "I enjoy working in a team and interacting with others.",
    category: "personality",
    options: createLikertOptions('agreement', 'Teamwork', 1)
  },
  {
    id: 2,
    text: "I prefer organizing my tasks and workspace in detail.",
    category: "personality",
    options: createLikertOptions('agreement', 'Conscientiousness_Detail', 2)
  },
  {
    id: 3,
    text: "I am comfortable leading a group project or taking initiative.",
    category: "personality",
    options: createLikertOptions('agreement', 'Leadership', 3)
  },
  {
    id: 4,
    text: "I like trying new ideas and solving complex problems.",
    category: "personality",
    options: createLikertOptions('agreement', 'Openness_ProblemSolving', 4)
  },
  {
    id: 5,
    text: "I feel at ease helping people who have questions or problems.",
    category: "personality",
    options: createLikertOptions('agreement', 'Helping_Altruism', 5)
  },
  {
    id: 6,
    text: "I handle unexpected changes or problems without much stress.",
    category: "personality",
    options: createLikertOptions('agreement', 'Emotional_Stability', 6)
  },
  {
    id: 7,
    text: "I prefer working on clear, structured tasks rather than vague ones.",
    category: "personality",
    options: createLikertOptions('agreement', 'Structure_Preference', 7)
  },
  {
    id: 8,
    text: "I often set high goals and work hard to achieve them.",
    category: "personality",
    options: createLikertOptions('agreement', 'Achievement_Striving', 8)
  },
  {
    id: 9,
    text: "I enjoy explaining technical things to people who are not experts.",
    category: "personality",
    options: createLikertOptions('agreement', 'Communication_Tech', 9)
  },
  {
    id: 10,
    text: "I feel energized after long discussions or meetings with colleagues.",
    category: "personality",
    options: createLikertOptions('agreement', 'Extraversion', 10)
  },

  // --- Section 2: Interest/Task Preferences (RIASEC-oriented) ---
  {
    id: 11,
    text: "Diagnosing and fixing computer or network problems.",
    category: "interest",
    options: createLikertOptions('interest', 'Realistic_Support', 11)
  },
  {
    id: 12,
    text: "Writing and debugging code to create software or apps.",
    category: "interest",
    options: createLikertOptions('interest', 'Investigative_Coding', 12)
  },
  {
    id: 13,
    text: "Designing the look and feel of a website or mobile app.",
    category: "interest",
    options: createLikertOptions('interest', 'Artistic_Design', 13)
  },
  {
    id: 14,
    text: "Checking software for bugs and ensuring quality.",
    category: "interest",
    options: createLikertOptions('interest', 'Conventional_QA', 14)
  },
  {
    id: 15,
    text: "Analyzing data to find patterns or insights.",
    category: "interest",
    options: createLikertOptions('interest', 'Investigative_Data', 15)
  },
  {
    id: 16,
    text: "Helping a customer solve a problem over a phone call or online chat.",
    category: "interest",
    options: createLikertOptions('interest', 'Social_Support', 16)
  },
  {
    id: 17,
    text: "Configuring or setting up network hardware (routers, cables, etc.).",
    category: "interest",
    options: createLikertOptions('interest', 'Realistic_Networking', 17)
  },
  {
    id: 18,
    text: "Solving complex logical puzzles or technical challenges.",
    category: "interest",
    options: createLikertOptions('interest', 'Investigative_Logic', 18)
  },
  {
    id: 19,
    text: "Working on creative tech projects like game or app design.",
    category: "interest",
    options: createLikertOptions('interest', 'Artistic_CreativeDev', 19)
  },
  {
    id: 20,
    text: "Learning new programming languages or technologies on my own.",
    category: "interest",
    options: createLikertOptions('interest', 'Investigative_Learning', 20)
  },
  {
    id: 21,
    text: "Investigating security incidents to protect computer systems.",
    category: "interest",
    options: createLikertOptions('interest', 'Investigative_Security', 21)
  },

  // --- Section 3: Work Values and Preferences ---
  {
    id: 22,
    text: "High salary and financial rewards.",
    category: "values",
    options: createLikertOptions('importance', 'Value_Money', 22)
  },
  {
    id: 23,
    text: "Job stability and security (steady income, permanent position).",
    category: "values",
    options: createLikertOptions('importance', 'Value_Security', 23)
  },
  {
    id: 24,
    text: "Opportunities for personal achievement and advancement.",
    category: "values",
    options: createLikertOptions('importance', 'Value_Achievement', 24)
  },
  {
    id: 25,
    text: "Working in a supportive team with friendly co-workers.",
    category: "values",
    options: createLikertOptions('importance', 'Value_Relationships', 25)
  },
  {
    id: 26,
    text: "Having a creative, flexible work environment.",
    category: "values",
    options: createLikertOptions('importance', 'Value_Creativity', 26)
  },
  {
    id: 27,
    text: "Learning and professional development opportunities.",
    category: "values",
    options: createLikertOptions('importance', 'Value_Growth', 27)
  },
  {
    id: 28,
    text: "Doing work that helps other people or the community.",
    category: "values",
    options: createLikertOptions('importance', 'Value_Helping', 28)
  },
  {
    id: 29,
    text: "Clear guidance and supervision from managers.",
    category: "values",
    options: createLikertOptions('importance', 'Value_Guidance', 29)
  },

  // --- Section 4: Work Environment and Learning ---
  {
    id: 30,
    text: "Which setting do you prefer for work/study?",
    category: "environment",
    options: [
      { id: "30a", text: "A fast-paced office with lots of changes", value: "Environment_FastPaced" },
      { id: "30b", text: "A quiet office or at home with a steady routine", value: "Environment_QuietRoutine" },
      { id: "30c", text: "An outdoor or field environment", value: "Environment_Field" },
      { id: "30d", text: "A creative open space (e.g. design lab)", value: "Environment_Creative" },
      { id: "30e", text: "No preference – I can adapt", value: "Environment_Adaptable" }
    ]
  },
  {
    id: 31,
    text: "How do you prefer to solve a challenging work problem?",
    category: "environment",
    options: [
      { id: "31a", text: "Collaborate and discuss with the team", value: "Solver_Collaborative" },
      { id: "31b", text: "Research and analyze before deciding", value: "Solver_Analytical" },
      { id: "31c", text: "Experiment quickly with trial and error", value: "Solver_Experimental" },
      { id: "31d", text: "Seek guidance from a mentor or supervisor", value: "Solver_Guided" },
      { id: "31e", text: "Work independently using logical steps", value: "Solver_Independent" }
    ]
  },
  {
    id: 32,
    text: "What motivates you most in a job?",
    category: "environment",
    options: [
      { id: "32a", text: "Helping customers or clients directly", value: "Motivator_Helping" },
      { id: "32b", text: "Building or creating something new", value: "Motivator_Building" },
      { id: "32c", text: "Earning recognition or promotions", value: "Motivator_Recognition" },
      { id: "32d", text: "Having a reliable routine each day", value: "Motivator_Routine" },
      { id: "32e", text: "Learning and solving difficult tasks", value: "Motivator_Learning" }
    ]
  },

  // --- Section 5: Self-Efficacy & Learning Confidence ---
  {
    id: 33,
    text: "I believe I can learn difficult technical skills if I put in enough effort.",
    category: "self_efficacy",
    options: createLikertOptions('agreement', 'SelfEfficacy_General', 33)
  },
  {
    id: 34,
    text: "When I don’t understand something technical at first, I keep trying until I figure it out.",
    category: "self_efficacy",
    options: createLikertOptions('agreement', 'SelfEfficacy_Persistence', 34)
  },
  {
    id: 35,
    text: "I am confident I can learn new software, tools, or systems even without much guidance.",
    category: "self_efficacy",
    options: createLikertOptions('agreement', 'SelfEfficacy_Independence', 35)
  },
  {
    id: 36,
    text: "Making mistakes while learning technology does not discourage me.",
    category: "self_efficacy",
    options: createLikertOptions('agreement', 'SelfEfficacy_ErrorTolerance', 36)
  },
  {
    id: 37,
    text: "I feel capable of handling a job that requires continuous learning and skill upgrades.",
    category: "self_efficacy",
    options: createLikertOptions('agreement', 'SelfEfficacy_Adaptability', 37)
  }
];