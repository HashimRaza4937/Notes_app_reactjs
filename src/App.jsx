import React, { useState } from "react";
import RecentNotes from "./components/RecentNotes";

const App = () => {
  const [heading, setHeading] = useState("");
  const [txt, setTxt] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    const newTask = [...task];
    newTask.push({ heading, txt });
    setTask(newTask);
    console.log(task);

    setHeading("");
    setTxt("");
  };
  return (
    <div className="h-screen lg:flex bg-black text-white ">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex lg:w-1/2  items-start flex-col p-10 gap-4"
      >
        <h1 className="text-4xl font-bold">Add Notes</h1>
        <input
          type="text"
          placeholder="Enter Notes Heading"
          className="px-5 py-2 w-full border-2 rounded outline-none font-medium"
          value={heading}
          onChange={(e) => {
            setHeading(e.target.value);
          }}
        />
        <textarea
          placeholder="Enter Details"
          className="px-5 h-32 w-full py-2 border-2 rounded outline-none font-medium"
          value={txt}
          onChange={(e) => {
            setTxt(e.target.value);
          }}
        />
        <button className="bg-white text-black px-5 py-2 w-full rounded outline-none font-medium active:bg-gray-300 active:scale-95">
          Add Note
        </button>
      </form>

      <RecentNotes task={task} setTask={setTask} />
    </div>
  );
};

export default App;
