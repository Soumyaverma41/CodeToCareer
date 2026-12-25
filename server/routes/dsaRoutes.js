import express from 'express';
import { DSATopic } from '../models/DSATopic.js';
import { auth, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

const DEFAULT_TOPICS = [
  { id: 'arrays-hashing', title: '1. Arrays & Hashing', description: 'Foundational array manipulations, frequency counting, prefix sums, and hash lookups.', iconName: 'LayoutGrid', order: 1 },
  { id: 'two-pointers', title: '2. Two Pointers & Sliding Window', description: 'Window optimization and linear-time pair finding techniques.', iconName: 'GitCompare', order: 2 },
  { id: 'linked-list-stack', title: '3. Linked Lists, Stacks & Queues', description: 'Pointer manipulation, monotonic stacks, and queue patterns.', iconName: 'Layers', order: 3 },
  { id: 'trees-bst', title: '4. Trees & Binary Search Trees', description: 'DFS/BFS traversals, recursion, and BST properties.', iconName: 'GitBranch', order: 4 },
  { id: 'graphs', title: '5. Graphs & Shortest Paths', description: 'BFS, DFS, topological sort, Union-Find, and Dijkstra.', iconName: 'Share2', order: 5 },
  { id: 'dynamic-programming', title: '6. Dynamic Programming', description: 'Memoization, tabulation, knapsack, and state transitions.', iconName: 'Cpu', order: 6 }
];

async function ensureTopicBucketsExist() {
  const count = await DSATopic.countDocuments();
  if (count === 0) {
    await DSATopic.insertMany(DEFAULT_TOPICS.map(t => ({ ...t, problems: [] })));
  }
}

// GET all DSA Topics and problems (or scoped to recruiter's problems if ?mine=true)
router.get('/', async (req, res) => {
  try {
    await ensureTopicBucketsExist();
    const topics = await DSATopic.find().sort({ order: 1 });
    res.json(topics.map(t => t.toJSON()));
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch DSA topics', error: err.message });
  }
});

// GET DSA Topics filtered to problems created by this recruiter
router.get('/mine', auth, requireAdmin, async (req, res) => {
  try {
    await ensureTopicBucketsExist();
    const topics = await DSATopic.find().sort({ order: 1 });
    const uid = req.user._id.toString();
    const scoped = topics.map(t => {
      const obj = t.toJSON();
      obj.problems = (obj.problems || []).filter(p => p.createdBy === uid);
      return obj;
    });
    res.json(scoped);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch recruiter DSA problems', error: err.message });
  }
});

// POST add a new problem to a topic (Recruiter only)
router.post('/problem', auth, requireAdmin, async (req, res) => {
  try {
    const { topicId, problem } = req.body;
    let topic = await DSATopic.findOne({ id: topicId });

    if (!topic) {
      topic = new DSATopic({
        id: topicId,
        title: topicId.replace(/-/g, ' ').toUpperCase(),
        order: 99,
        problems: []
      });
    }

    topic.problems.push({
      ...problem,
      createdBy: req.user._id.toString()
    });
    await topic.save();
    res.status(201).json(topic.toJSON());
  } catch (err) {
    res.status(500).json({ message: 'Failed to add DSA problem', error: err.message });
  }
});

// DELETE a problem across topics (Recruiter can only delete problems they created)
router.delete('/problem/:problemId', auth, requireAdmin, async (req, res) => {
  try {
    const { problemId } = req.params;
    const uid = req.user._id.toString();

    await DSATopic.updateMany(
      {},
      { $pull: { problems: { id: problemId, createdBy: uid } } }
    );
    res.json({ message: 'Problem removed successfully', problemId });
  } catch (err) {
    res.status(500).json({ message: 'Failed to remove DSA problem', error: err.message });
  }
});

export default router;
