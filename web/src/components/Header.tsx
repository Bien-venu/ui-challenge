import Profile from "./Profile";
import Search from "./Search";

const Header = () => {
  return (
    <div className="bg-primary h-fit p-20 py-32">
      <Profile />
      <Search />
    </div>
  );
};

export default Header;
