import { AptitudeTopicSummary, AptitudeQuestion } from '../types';

// Formula summaries reference guide
export const aptitudeSummaries: AptitudeTopicSummary[] = [
  {
    id: 'time-and-work',
    title: 'Time & Work',
    category: 'Quantitative',
    icon: 'Clock',
    summary: 'One of the most frequently asked topics in company assessments.',
    keyFormulas: [
      { formula: 'Work Done = Rate × Time', note: 'If A does work in D days, rate per day = 1/D' },
      { formula: 'Combined Rate (A + B) = (A + B) / (A × B)', note: 'Time taken together = (A × B) / (A + B) days' }
    ],
    tips: [
      'Assume total work as LCM of individual days to avoid handling fractions.'
    ]
  },
  {
    id: 'speed-distance-time',
    title: 'Speed, Distance & Time',
    category: 'Quantitative',
    icon: 'Compass',
    summary: 'Relative speed concepts, train crossings, and average speed.',
    keyFormulas: [
      { formula: 'Speed = Distance / Time', note: 'Convert km/h to m/s: multiply by 5/18' },
      { formula: 'Average Speed = 2xy / (x + y)', note: 'For equal distance at speeds x and y' }
    ],
    tips: [
      'Trains crossing pole: distance = train length. Crossing platform: distance = train + platform length.'
    ]
  }
];

// Zero dummy data - Live questions are fetched from MongoDB API
export const aptitudeQuestions: AptitudeQuestion[] = [];
