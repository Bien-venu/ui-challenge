import { useState } from "react";
import type { Category } from "../data/mockTopics";

import Filter from "./Filter";
// import List from "./List";

export type FilterCategory = "All" | Category;

const MainScreen = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>("All");

  return (
    <div className="flex flex-col gap-10 px-20">
      <Filter selected={selectedCategory} onSelect={setSelectedCategory} />

      {/* <List category={selectedCategory} /> */}
    </div>
  );
};

export default MainScreen;
