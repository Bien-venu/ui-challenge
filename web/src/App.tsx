import Header from "./components/Header";
import Main from "./components/MainScreen";

const App = () => {
  return (
    <div className="flex flex-col gap-10 w-full h-screen overflow-hidden">
      <Header />
      <Main />
    </div>
  );
};

export default App;
