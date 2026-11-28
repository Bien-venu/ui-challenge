import Profile from "./Profile";
import Search from "./Search";

const Header = () => {
  return (
    <div className="bg-primary flex flex-col gap-6 h-fit p-20 pt-32">
      <Profile />
      <Search />
    </div>
  );
};

export default Header;
