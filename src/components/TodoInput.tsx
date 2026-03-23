import { useState } from "react";

type Props = {
  addTodo: (text: string) => void;
};

function TodoInput({ addTodo }: Props) {
  const [input, setInput] = useState("");

  const handleAdd = () => {
    if (input === "") return;

    addTodo(input);
    setInput("");
  };

  return (
    <div className="input-section">
      <input
        type="text"
        placeholder="Enter a task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleAdd}>
        Add
      </button>
    </div>
  );
}

export default TodoInput;