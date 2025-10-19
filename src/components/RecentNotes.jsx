const RecentNotes = (props) => {
  const deleteTask = (index) => {
    const newTask = [...props.task];
    newTask.splice(index, 1);
    props.setTask(newTask);
  };
  return (
    <>
      <div className="p-10 lg:border-l-2 lg:w-1/2">
        <h1 className="text-4xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap items-start justify-start gap-5 mt-5 h-[90%] overflow-auto">
          {props.task.map((item, index) => (
            <div
              key={index}
              className="flex flex-col justify-between items-start relative h-52 w-40 bg-white rounded-2xl bg-[url('https://static.vecteezy.com/system/resources/previews/037/152/677/non_2x/sticky-note-paper-background-free-png.png')] bg-cover pb-1"
            >
              <div className="w-full flex-1 overflow-hidden">
                <h3 className="text-black font-bold text-xl pt-4 pb-2 px-3">
                  {item.heading}
                </h3>
                <p className="text-gray-500 p-3 break-words overflow-hidden">
                  {item.txt}
                </p>
              </div>

              <button
                onClick={() => deleteTask(index)}
                className="w-[90%] bg-red-500 text-white py-2 text-xs ml-2 rounded font-bold mb-0 cursor-pointer active:scale-95"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default RecentNotes;
