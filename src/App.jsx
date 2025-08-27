import React from "react";
import "./App.css";
import Card from "./components/Card";

function App() {
	const response = [
  {
	id: 1,
    title: "Whispers of the Syntax",
    description: "In a digital world on the brink of collapse, a rebellious coder unearths a forgotten programming language that holds the key to restoring balance—or destroying everything. A thrilling journey through firewalls, forgotten algorithms, and the limits of human logic."
  },
  {
	id: 2,
    title: "The Loop Paradox",
    "description": "When a quantum developer discovers a bug that loops reality, he must debug the fabric of time before the world resets permanently. A fast-paced techno-thriller merging science, code, and fate."
  },
  {
	id: 3,
    title: "Variables of Fate",
    "description": "A prodigy coder stumbles upon encrypted messages hidden in open-source projects around the globe. The deeper she digs, the clearer it becomes: someone is rewriting destiny, one variable at a time."
  },
  {
	id: 4,
    title: "Compiled Dreams",
    description: "In a future where dreams are converted into executable code, a sleep engineer becomes entangled in a conspiracy that could corrupt the minds of millions. Can she escape the system she helped build?"
  },
  {
	id: 5,
    title: "The Silent Commit",
    description: "A disgraced developer returns to the tech world with one last shot at redemption. But his new project holds secrets, and every commit uncovers a darker layer of the truth."
  }
]
	return (
      <div className="bg-zinc-950 h-screen flex justify-center items-center gap-2">
        {response.map( (data) => (
			<Card data={data} key={data.id}/>
		))}
      </div>
  );
}

export default App;
