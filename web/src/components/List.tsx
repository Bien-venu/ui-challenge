import { MOCK_TOPICS } from "../data/mockTopics";
import Card from "./Card";
import type { FilterCategory } from "./MainScreen";

interface ListProps {
  category: FilterCategory;
  search: string;
}

const List = ({ category, search }: ListProps) => {
  const topics = MOCK_TOPICS.topics.filter((topic) => {
    const matchesCategory = category === "All" || topic.category === category;

    const matchesSearch =
      topic.title.toLowerCase().includes(search.toLowerCase()) ||
      topic.summary.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex overflow-hidden flex-col h-full gap-6">
      <p className="text-black/70 text-base">{topics.length} topics</p>

      {topics.length === 0 ? (
        <div className="flex rounded-2xl bg-black/5 flex-col items-center justify-center h-full gap-4">
          <p className="text-black/70 text-base">No topics found</p>
        </div>
      ) : (
        <div className="gap-4 grid grid-cols-3 overflow-auto h-full">
          {topics.map((topic) => (
            <Card topic={topic} />
          ))}
        </div>
      )}
    </div>
  );
};

export default List;
