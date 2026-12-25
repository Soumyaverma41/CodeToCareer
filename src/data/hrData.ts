import { HRQuestion } from '../types';

export const hrQuestionsData: HRQuestion[] = [
  {
    id: 'hr-1',
    category: 'Introduction',
    question: 'Tell me about yourself / Walk me through your resume.',
    whyAsked: 'Tests your communication, self-awareness, storytelling ability, and whether your background aligns with the job role. Sets the tone for the entire interview.',
    starFramework: {
      situation: 'Present: Briefly state your current role, educational background, and core focus area.',
      task: 'Past: Highlight 1-2 major technical milestones, projects, or internships where you made measurable impact.',
      action: 'Skills: Connect your core technical proficiencies (e.g. Full Stack, DSA, Distributed Systems) with real outcomes.',
      result: 'Future: Explain why you are excited about this specific company and how this role is the natural next step.'
    },
    sampleAnswer: '"Hello! I am a final-year Computer Science student passionate about building performant web applications and distributed systems. Over the past 2 years, I have worked extensively with React, Node.js, and Cloud services. During my internship at XYZ, I optimized our API response latency by 35% through Redis caching and query indexing. I also love algorithmic problem solving and have solved over 400 questions across LeetCode and Codeforces. I’ve been closely following your engineering team’s recent work on distributed payment systems, and I would love to bring my problem-solving drive and full-stack experience to contribute here."',
    dos: [
      'Keep it concise (60 to 90 seconds maximum).',
      'Follow the Present -> Past -> Future structure.',
      'Tailor the ending specifically to the company and role you are interviewing for.'
    ],
    donts: [
      'Do not recite your entire resume chronologically starting from high school.',
      'Avoid sharing overly personal or irrelevant hobbies unless asked.',
      'Never speak negatively about past employers, professors, or colleges.'
    ]
  },
  {
    id: 'hr-2',
    category: 'Behavioral',
    question: 'Tell me about a time you faced a difficult technical challenge and how you overcame it.',
    whyAsked: 'Assesses resilience, debugging methodology, resourcefulness under pressure, and intellectual grit.',
    starFramework: {
      situation: 'In my final-year capstone project, our real-time collaborative code editor began crashing under simulated concurrent traffic of 50+ users.',
      task: 'As the backend lead, I had to identify the root cause of the memory leaks and WebSocket disconnections within 48 hours before the review demo.',
      action: 'I used Chrome DevTools and Node.js heap profilers to trace uncollected event listeners. I refactored our socket state management, implemented connection pooling, and introduced Redis Pub/Sub for message broadcasting.',
      result: 'The server successfully handled 250+ simultaneous active connections with sub-40ms latency, zero crashes, and our team scored an A+ grade.'
    },
    sampleAnswer: '"During my capstone project, our collaborative editor experienced severe WebSocket disconnects when testing 50+ concurrent users. As backend lead, I profiled the Node.js event loop using heap dumps and identified memory leaks caused by lingering event listeners. I refactored the socket event lifecycle, introduced Redis Pub/Sub for message brokering, and load-tested with Artillery. This resolved the leaks, lowered latency from 320ms to 38ms, and allowed our platform to handle 250+ concurrent connections smoothly."',
    dos: [
      'Use the STAR method explicitly.',
      'Quantify the outcome (percentages, milliseconds, user counts).',
      'Give credit to your team while making your individual contribution crystal clear.'
    ],
    donts: [
      'Avoid vague generalities like "I just worked really hard and fixed it".',
      'Do not choose a trivial bug that was just a missing semicolon.',
      'Never blame team members for the issue.'
    ]
  },
  {
    id: 'hr-3',
    category: 'Company Fit',
    question: 'Why do you want to join our company specifically?',
    whyAsked: 'Checks whether you have done your homework, understand their mission/products, and are genuinely interested rather than bulk-applying.',
    starFramework: {
      situation: 'Research the company’s recent launches, tech stack, open-source contributions, or engineering blog posts.',
      task: 'Connect their technical challenges with your personal engineering interests and career goals.',
      action: 'Articulate how your specific strengths can create value for their ongoing initiatives.',
      result: 'Conclude with how their engineering culture will help you grow into a high-impact engineer.'
    },
    sampleAnswer: '"I have been following your engineering blog, particularly your recent post detailing how you migrated to micro-frontends and improved core web vitals by 40%. Coming from a background where I spent considerable time optimizing front-end bundle sizes and client-side rendering, I am deeply impressed by your engineering standards. Beyond the tech stack, I admire your high-ownership culture and customer-first approach. Being part of an organization that impacts millions of daily transactions is exactly where I want to push my limits and grow."',
    dos: [
      'Mention specific products, architecture blogs, or values of the company.',
      'Show genuine passion and enthusiasm.',
      'Explain what YOU bring to the table, not just what the company gives you.'
    ],
    donts: [
      'Never give generic answers like "It is a Fortune 500 company with great salary and perks".',
      'Do not confuse the company with its competitor (e.g. confusing Uber with Lyft features).'
    ]
  },
  {
    id: 'hr-4',
    category: 'Leadership & Conflict',
    question: 'Tell me about a time you had a disagreement with a team member or manager. How did you handle it?',
    whyAsked: 'Evaluates emotional intelligence, conflict resolution, professionalism, and ability to disagree and commit.',
    starFramework: {
      situation: 'During our college hackathon project, our front-end developer wanted to build the app using vanilla JS for speed, while I advocated for React with TypeScript.',
      task: 'We had only 24 hours to deliver a functional MVP and could not afford wasted time debating.',
      action: 'Instead of arguing, I quickly set up a 15-minute timebox where we listed pros and cons. I acknowledged their valid point about setup speed, but demonstrated that using a pre-configured Vite + React template would allow us to reuse existing component libraries and prevent state bugs through TypeScript typing.',
      result: 'We agreed on the Vite template, completed all MVP features 3 hours ahead of deadline, and won 2nd prize in the track.'
    },
    sampleAnswer: '"In a 24-hour hackathon, our teammate wanted to write pure vanilla JavaScript to start immediately, whereas I recommended a Vite + React setup for reliable state management. Rather than letting it stall progress, I listened to their concerns about setup time, and showed how Vite gave us instant hot-reloading with zero config plus rich UI components. We agreed on this approach, completed the project 3 hours early, and won second place. The key was focusing on objective project goals rather than personal ego."',
    dos: [
      'Focus on objective data and project goals, not personal clashes.',
      'Show that you actively listened and respected their point of view.',
      'Demonstrate a positive, constructive outcome.'
    ],
    donts: [
      'Never portray the other person as foolish or obstinate.',
      'Avoid claiming that you "never had any disagreements" (sounds artificial).'
    ]
  },
  {
    id: 'hr-5',
    category: 'Scenario Based',
    question: 'Where do you see yourself in 3 to 5 years?',
    whyAsked: 'Tests your career planning, ambition, loyalty, and whether your expectations match the career growth path at the company.',
    starFramework: {
      situation: 'Current: Starting as a foundational engineer mastering the codebase.',
      task: 'Growth: Deepening expertise into system design, architecture, and domain leadership.',
      action: 'Contribution: Taking end-to-end ownership of major services and mentoring junior developers.',
      result: 'Aspiration: Becoming a reliable Senior Engineer / Technical Lead recognized for engineering excellence.'
    },
    sampleAnswer: '"Over the next 2-3 years, my primary goal is to become an expert in the systems and services owned by my team, taking complete end-to-end ownership of features from design to production deployment. In 3 to 5 years, I envision myself growing into a Senior Engineer role where I can architect robust distributed systems, participate in cross-functional design decisions, and mentor new campus hires. Ultimately, I want to be recognized as someone who delivers reliable technical solutions to ambiguous business challenges."',
    dos: [
      'Keep it aligned with the engineering career ladder (SDE-1 -> SDE-2 -> Senior/Lead).',
      'Emphasize both technical mastery and mentorship/leadership.',
      'Express commitment to growing within the organization.'
    ],
    donts: [
      'Avoid saying "I want to start my own startup in 2 years" or "I want your job".',
      'Do not say "I haven’t really thought about it".'
    ]
  }
];

export const questionsToAskInterviewer = [
  {
    category: 'Engineering Culture & Architecture',
    question: 'How does the engineering team balance shipping new features with technical debt and code refactoring?'
  },
  {
    category: 'Team Onboarding & Growth',
    question: 'What does success look like for a new engineer in this role during their first 90 days?'
  },
  {
    category: 'Technical Challenges',
    question: 'What is the most technically complex or interesting architectural challenge your team solved in the past 6 months?'
  },
  {
    category: 'Day in the Life',
    question: 'How is work organized between asynchronous documentation, code reviews, and meetings on an average day?'
  }
];
