import React from "react";
import { useState } from "react";
import { X } from 'lucide-react';


const App = () => {

  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, settask] = useState([]);


  const submitHandler = (e) => {
    e.preventDefault();

    const copyTask = [...task];

    copyTask.push({ title, details });
    
    settask(copyTask);
    console.log(task);
    
    
    
    setDetails("");
    setTitle("");
  };

  const deleteHandler = (index) => {
    const copyTask = [...task];
    copyTask.splice(index, 1);
    settask(copyTask);
  }

  return (
    <div className="h-screen bg-black text-white lg:flex">
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex items-start flex-col gap-4 p-10 w-full lg:w-1/2"
      >
      <h1 className="text-5xl font-bold">Add Notes</h1>
        <input
          type="text"
          placeholder="Enter Heading"
          className="px-5 w-full font-medium  py-2 border-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}

        />
        <textarea
          placeholder="Enter Notes Details"
          className="px-5 h-20 font-medium w-full py-2 border-2 rounded"
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        ></textarea>
        <button
          type="submit"
          className="bg-white w-full text-black text-xl h-12 rounded-2xl transform active:scale-95 transition-transform duration-150"
        >
          Add Notes
        </button>
      </form>
      <div className=" p-10 border-l w-full h-full lg:w-1/2">
        <h1 className="text-5xl font-bold">Recent Notes</h1>
        <div className="flex flex-wrap gap-4 mt-4 h-[90%] overflow-auto">
          {task.map((item, index) => (
            <div
              key={index}
              className=" relative bg-cover bg-[url('https://pngimg.com/d/sticky_note_PNG18914.png')] text-black p-4 rounded w-52 h-52 bg-center flex flex-col"
            >
              <h2 onClick={() => deleteHandler(index)} className="cursor-pointer active:scale-95 bg-red-500 absolute top-2 right-2 w-6 h-6 rounded flex items-center justify-center"><X /></h2>
              <h2 className="font-bold text-xl border-b-2 pb-2">
                {item.title}
              </h2>
              <p className="mt-2">{item.details}</p>
            </div>
          ))}
          
        </div>
      </div>
    </div>
  );
};

export default App;
