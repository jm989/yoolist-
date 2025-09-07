"use client"
import Image from "next/image";
import  { useState } from "react";


export default function Home() {
  const initialTasks = [];
  const [taskList, setTasks] = useState(initialTasks);
  const [currentInput, setInput] = useState('');

  function handleDeleteTask (indexToDelete) {
    const newTaskList = taskList.filter((task, index) => {
      return index !== indexToDelete
    });
    setTasks(newTaskList);

  };
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1>YooList</h1>
          <input value={currentInput} type="text" className="border border-gray-400 rounded-md p-2" onChange={(e) => {
            setInput(e.target.value);
          }} />
          <button className="border border-gray-400 rounded-md p-1" onClick={() => {
            setTasks([...taskList, currentInput]);
            setInput("");
          }}>
          CLICK ME
          </button>
        <ul>
          {taskList.map((task, index) => {
            return (
              <li key={task}>
                {task}
                <button className="border border-gray-400 rounded-md p-1 m-2" onClick={() => {
                  handleDeleteTask(index);
                }}>Delete Task</button>
                </li>
          )})}
        </ul>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Learn
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js&utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          Examples
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org?utm_source=create-next-app&utm_medium=appdir-template-tw&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Go to nextjs.org →
        </a>
      </footer>
    </div>
  );
}
