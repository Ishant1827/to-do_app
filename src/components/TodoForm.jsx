import { useState } from "react";

function TodoForm({ addTask }) {
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addTask(input);

    setInput("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button>Add</button>
    </form>
  );
}

export default TodoForm;