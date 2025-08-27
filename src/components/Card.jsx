import React from "react";

function Card({ data }) {
  return (
    <div className="card-container h-72 w-80 border border-sky-700 flex flex-col justify-between items-center p-8 rounded-sm bg-zinc-900">
      <h3 className="text-2xl text-zinc-200">{data.title}</h3>
      <p className="text-sm text-zinc-400">{data.description}</p>
      <button className="text-md text-sky-100 bg-sky-700 px-4 py-2 rounded-md shadow">
        Enter
      </button>
    </div>
  );
}

export default Card;
