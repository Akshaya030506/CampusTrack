
import { useState, useEffect } from "react";

function DSATracker() {

  // Load saved problems from localStorage
  const [problems, setProblems] = useState(() => {
    const savedProblems = localStorage.getItem("campustrack_dsa");
    return savedProblems ? JSON.parse(savedProblems) : [];
  });

  // Form input states
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("Arrays");
  const [difficulty, setDifficulty] = useState("Easy");
  const [platform, setPlatform] = useState("LeetCode");
  const [link, setLink] = useState("");

  // Track which problem is being edited
  const [editingId, setEditingId] = useState(null);

  // Save problems whenever the list changes
  useEffect(() => {
    localStorage.setItem("campustrack_dsa", JSON.stringify(problems));
  }, [problems]);

  // Add a new problem or update an existing one
  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") {
      return;
    }

    if (editingId !== null) {

      setProblems(problems.map((problem) =>
        problem.id === editingId
          ? { ...problem, title: title.trim(), topic, difficulty, platform, link: link.trim() }
          : problem
      ));

      setEditingId(null);

    } else {

      const newProblem = {
        id: Date.now(),
        title: title.trim(),
        topic,
        difficulty,
        platform,
        link: link.trim(),
        solved: false
      };

      setProblems([...problems, newProblem]);
    }

    resetForm();
  }

  // Clear form inputs
  function resetForm() {
    setTitle("");
    setTopic("Arrays");
    setDifficulty("Easy");
    setPlatform("LeetCode");
    setLink("");
    setEditingId(null);
  }

  // Edit a problem
  function editProblem(problem) {
    setTitle(problem.title);
    setTopic(problem.topic);
    setDifficulty(problem.difficulty);
    setPlatform(problem.platform);
    setLink(problem.link);
    setEditingId(problem.id);
  }

  // Delete a problem
  function deleteProblem(id) {
    setProblems(problems.filter((problem) => problem.id !== id));

    if (editingId === id) {
      resetForm();
    }
  }

  // Mark a problem as solved or pending
  function toggleSolved(id) {
    setProblems(problems.map((problem) =>
      problem.id === id
        ? { ...problem, solved: !problem.solved }
        : problem
    ));
  }

  // Calculate problem statistics
  const solvedCount = problems.filter(
    (problem) => problem.solved
  ).length;

  const pendingCount = problems.length - solvedCount;

  return (
    <div className="dsa-page">

      {/* Page heading */}
      <div className="dsa-header">
        <h1>DSA Progress Tracker</h1>
        <p>Track your coding practice and improve your problem-solving skills.</p>
      </div>

      {/* Statistics */}
      <div className="dsa-stats">

        <div className="dsa-stat-card">
          <h3>Total Problems</h3>
          <h2>{problems.length}</h2>
        </div>

        <div className="dsa-stat-card">
          <h3>Solved</h3>
          <h2>{solvedCount}</h2>
        </div>

        <div className="dsa-stat-card">
          <h3>Pending</h3>
          <h2>{pendingCount}</h2>
        </div>

      </div>

      {/* Add problem form */}
      <form className="dsa-form" onSubmit={handleSubmit}>

        <h2>
          {editingId !== null ? "Edit Problem" : "Add New Problem"}
        </h2>

        <input
          type="text"
          placeholder="Enter problem name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="dsa-form-row">

          <select
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
          >
            <option value="Arrays">Arrays</option>
            <option value="Strings">Strings</option>
            <option value="Binary Search">Binary Search</option>
            <option value="Sorting">Sorting</option>
            <option value="Linked List">Linked List</option>
            <option value="Stack and Queue">Stack and Queue</option>
            <option value="Trees">Trees</option>
            <option value="Graphs">Graphs</option>
            <option value="Dynamic Programming">Dynamic Programming</option>
            <option value="Greedy">Greedy</option>
            <option value="Backtracking">Backtracking</option>
            <option value="Other">Other</option>
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
          >
            <option value="Easy">Easy</option>
            <option value="Medium">Medium</option>
            <option value="Hard">Hard</option>
          </select>

        </div>

        <div className="dsa-form-row">

          <select
            value={platform}
            onChange={(e) => setPlatform(e.target.value)}
          >
            <option value="LeetCode">LeetCode</option>
            <option value="CodeChef">CodeChef</option>
            <option value="Smart Interviews">Smart Interviews</option>
            <option value="HackerRank">HackerRank</option>
            <option value="Other">Other</option>
          </select>

          <input
            type="url"
            placeholder="Problem link (optional)"
            value={link}
            onChange={(e) => setLink(e.target.value)}
          />

        </div>

        <div className="dsa-form-buttons">

          <button type="submit" className="dsa-add-btn">
            {editingId !== null ? "Update Problem" : "Add Problem"}
          </button>

          {editingId !== null && (
            <button
              type="button"
              className="dsa-cancel-btn"
              onClick={resetForm}
            >
              Cancel
            </button>
          )}

        </div>

      </form>

      {/* Problem list */}
      <div className="dsa-list">

        <h2>My DSA Problems</h2>

        {problems.length === 0 ? (
          <p className="dsa-empty">
            No problems added yet. Add your first DSA problem!
          </p>
        ) : (

          problems.map((problem) => (

            <div
              className={`dsa-problem ${problem.solved ? "solved" : ""}`}
              key={problem.id}
            >

              <div className="dsa-problem-details">

                <h3>{problem.title}</h3>

                <p>
                  Topic: {problem.topic} | Platform: {problem.platform}
                </p>

                <span className={`dsa-difficulty ${problem.difficulty.toLowerCase()}`}>
                  {problem.difficulty}
                </span>

                {problem.link && (
                  <p>
                    <a href={problem.link} target="_blank" rel="noopener noreferrer">
                      Open Problem
                    </a>
                  </p>
                )}

              </div>

              <div className="dsa-actions">

                <button
                  type="button"
                  className="dsa-solve-btn"
                  onClick={() => toggleSolved(problem.id)}
                >
                  {problem.solved ? "Undo" : "Mark Solved"}
                </button>

                <button
                  type="button"
                  className="dsa-edit-btn"
                  onClick={() => editProblem(problem)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  className="dsa-delete-btn"
                  onClick={() => deleteProblem(problem.id)}
                >
                  Delete
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>
  );
}

export default DSATracker;
