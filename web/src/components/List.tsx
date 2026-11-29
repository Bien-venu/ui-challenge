import { useEffect, useState } from "react";
import { getTopics } from "../services/topicService";
import Card from "./Card";
import type { FilterCategory } from "./MainScreen";
import type { Topic } from "../data/mockTopics";

interface ListProps {
  category: FilterCategory;
  search: string;
}

const List = ({ category, search }: ListProps) => {
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    const fetchTopics = async () => {
      try {
        const data = await getTopics();
        setTopics(data.topics);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTopics();
  }, []);

  const filteredTopics = topics.filter((topic) => {
    const matchesCategory = category === "All" || topic.category === category;

    const matchesSearch =
      topic.title.toLowerCase().includes(search.toLowerCase()) ||
      topic.summary.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex overflow-hidden flex-col  h-full gap-6">
      <p className="text-black/70 text-base">{topics.length} topics</p>

      {filteredTopics.length === 0 ? (
        <div className="flex rounded-2xl bg-black/5 flex-col items-center justify-center h-full gap-4">
          <p className="text-black/70 text-base">No topics found</p>
        </div>
      ) : (
        <div className="gap-4 grid sm:grid-cols-2 grid-cols-1 lg:grid-cols-3 overflow-auto sm:pr-6 h-full">
          {filteredTopics.map((topic) => (
            <Card topic={topic} key={topic.id} />
          ))}
        </div>
      )}
    </div>
  );
};

export default List;
