import { useQueryClient } from "@tanstack/react-query";
import Row from "../Row";
import "./Table.css";
const Table = ({ option }) => {
  const queryClient = useQueryClient();

  const data = queryClient.getQueryData(["dados", option]) || [];

  return (
    <div className="table">
      {data.map((item, index) => (
        <div className="item__row" key={item.id || index}>
          <div>{index}</div>
          <Row dados={item} />
        </div>
      ))}
    </div>
  );
};
export default Table;
