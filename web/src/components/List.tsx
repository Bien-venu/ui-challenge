import { MOCK_TOPICS } from "../data/mockTopics";
import type { FilterCategory } from "./MainScreen";

interface ListProps {
  category: FilterCategory;
}

const List = ({ category }: ListProps) => {
  const topics = MOCK_TOPICS.topics.filter(
    (topic) => category === "All" || topic.category === category,
  );

  return (
    <div className="flex flex-col gap-6">
      <p className="text-black/70 text-base">{topics.length} topics</p>

      {topics.map((topic) => (
        <article key={topic.id}>
          <h3>{topic.title}</h3>
          <p>{topic.summary}</p>
        </article>
      ))}
    </div>
  );
};

export default List;
