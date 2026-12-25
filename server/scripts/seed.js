import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User.js';
import { Job } from '../models/Job.js';
import { Application } from '../models/Application.js';
import { DSATopic } from '../models/DSATopic.js';
import { AptitudeQuestion } from '../models/AptitudeQuestion.js';
import { CompanyProcess } from '../models/CompanyProcess.js';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/careerforge';

const DEFAULT_TOPICS = [
  { id: 'arrays-hashing', title: '1. Arrays & Hashing', description: 'Foundational array manipulations, frequency counting, prefix sums, and hash lookups.', iconName: 'LayoutGrid', order: 1, problems: [] },
  { id: 'two-pointers', title: '2. Two Pointers & Sliding Window', description: 'Window optimization and linear-time pair finding techniques.', iconName: 'GitCompare', order: 2, problems: [] },
  { id: 'linked-list-stack', title: '3. Linked Lists, Stacks & Queues', description: 'Pointer manipulation, monotonic stacks, and queue patterns.', iconName: 'Layers', order: 3, problems: [] },
  { id: 'trees-bst', title: '4. Trees & Binary Search Trees', description: 'DFS/BFS traversals, recursion, and BST properties.', iconName: 'GitBranch', order: 4, problems: [] },
  { id: 'graphs', title: '5. Graphs & Shortest Paths', description: 'BFS, DFS, topological sort, Union-Find, and Dijkstra.', iconName: 'Share2', order: 5, problems: [] },
  { id: 'dynamic-programming', title: '6. Dynamic Programming', description: 'Memoization, tabulation, knapsack, and state transitions.', iconName: 'Cpu', order: 6, problems: [] }
];

const resetDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('[Reset] Connected to MongoDB');

    await User.deleteMany({});
    await Job.deleteMany({});
    await Application.deleteMany({});
    await DSATopic.deleteMany({});
    await AptitudeQuestion.deleteMany({});
    await CompanyProcess.deleteMany({});

    await DSATopic.insertMany(DEFAULT_TOPICS);
    console.log('[Reset] Removed all dummy data and initialized clean DSA topic buckets.');
    process.exit(0);
  } catch (err) {
    console.error('[Reset] Error resetting database:', err.message);
    process.exit(1);
  }
};

resetDatabase();
