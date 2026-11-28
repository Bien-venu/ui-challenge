import Filter from "./Filter";
import List from "./List";

const Main = () => {
  return (
    <div className="flex flex-col gap-4 px-20">
      <Filter />
      <List />
    </div>
  );
};

export default Main;
