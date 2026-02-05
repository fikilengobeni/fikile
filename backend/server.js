const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let polls = [
  {
    id: 1,
    question: "What's your favorite programming language?",
    options: [
      { name: "JavaScript / TypeScript", votes: 0 },
      { name: "Python", votes: 0 }
    ]
  },
  {
    id: 2,
    question: "How do you prefer to work?",
    options: [
      { name: "Remote", votes: 0 },
      { name: "In-office", votes: 0 }
    ]
  }
];

app.get("/", (req, res) => {
  res.send("Voting System Backend is running");
});

app.get("/polls", (req, res) => {
  res.json(polls);
});

app.post("/vote", (req, res) => {
  const { pollId, optionIndex } = req.body;

  if (pollId === undefined || optionIndex === undefined) {
    return res.status(400).json({ error: "pollId and optionIndex required" });
  }

  const poll = polls.find(p => p.id === pollId);

  if (!poll || !poll.options[optionIndex]) {
    return res.status(400).json({ error: "Invalid poll or option" });
  }

  poll.options[optionIndex].votes += 1;

  res.json({ message: "Vote recorded", poll });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
