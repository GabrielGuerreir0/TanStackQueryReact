import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import "./App.css";
import Home from "./page/Home";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <QueryClientProvider client={queryClient}>
        <Home />
      </QueryClientProvider>
    </>
  );
}

export default App;
