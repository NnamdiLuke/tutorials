import { useQuery } from "@tanstack/react-query";
import "./App.css";
import { useState } from "react";
import createTodoQueryOptions from "./queryOptions/createTodoQueryOptions";

function App() {
  const { data, isPending } = useQuery(createTodoQueryOptions());
  return (
    <>
      <div>{isPending ? "Loading..." : JSON.stringify(data?.slice(0, 10))}</div>
    </>
  );
}

export default App;
