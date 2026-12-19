import { useQuery } from "@tanstack/react-query";
import "./App.css";

function App() {
  const { data, isFetching, isError, refetch } = useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });
  return (
    <>
      <div>
        {isFetching
          ? "Loading..."
          : isError
            ? "Error!"
            : JSON.stringify(data.slice(0, 5))}
      </div>
      <button onClick={() => refetch()}>Refresh</button>
    </>
  );
}

const getTodos = async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  const response = await fetch("https://jsonplaceholder.typicode.com/todos");
  return await response.json();
};
export default App;
