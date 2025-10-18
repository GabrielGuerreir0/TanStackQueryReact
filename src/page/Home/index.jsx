import Button from "../../components/Button";
import Table from "../../components/Table";
import "./Home.css";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";

const Home = () => {
  const [option, setOption] = useState("todos");
  const [count, setCount] = useState(0);

  const fechData = async (opt) => {
    const resp = await fetch(`https://jsonplaceholder.typicode.com/${opt}`);
    if (!resp.ok) throw new Error("erro ao buscar dados");
    console.log("rquisiçao: " + resp);
    setCount((prevState) => prevState + 1);

    return resp.json();
  };
  const {
    data = [],
    isPending,
    isError,
    refetch,
  } = useQuery({
    queryKey: ["dados", option],
    queryFn: () => fechData(option),
    enabled: !!option,
    staleTime: 1000 * 60,
    cacheTime: 1000 * 60 * 5,
  });
  const changeOption = (opt) => {
    setOption(opt);
    // refetch();
  };

  return (
    <div>
      <div>
        <Button onClick={() => changeOption("posts")} valor="posts" />
        <Button onClick={() => changeOption("todos")} valor="todos" />
        <Button onClick={() => changeOption("users")} valor="users" />
        <div className="contador"> requisições chamadas: {count}</div>
      </div>
      <Table option={option} />
    </div>
  );
};
export default Home;
