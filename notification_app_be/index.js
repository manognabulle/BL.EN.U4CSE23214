const express = require("express");

const app = express();

const PORT = 3000;

// Dummy notifications
const notifications = [
  {
    ID: "1",
    Type: "Placement",
    Message: "Google Hiring",
    Timestamp: "2026-04-22 17:51:18"
  },
  {
    ID: "2",
    Type: "Result",
    Message: "Mid Sem Result",
    Timestamp: "2026-04-22 17:51:30"
  },
  {
    ID: "3",
    Type: "Event",
    Message: "Tech Fest",
    Timestamp: "2026-04-22 17:50:06"
  }
];

// Priority
const priorityMap = {
  Placement: 3,
  Result: 2,
  Event: 1
};

app.get("/top-notifications", (req, res) => {

  notifications.sort((a, b) => {

    const priorityA = priorityMap[a.Type] || 0;
    const priorityB = priorityMap[b.Type] || 0;

    if (priorityB !== priorityA) {
        return priorityB - priorityA;
    }

    return new Date(b.Timestamp) - new Date(a.Timestamp);
});
  const top10 = notifications.slice(0, 10);

  res.json(top10);
});

app.get("/", (req, res) => {
  res.send("Server Running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});