import React from "react";
import Counter, { 
  FetchOnClick, 
  FetchOnEffectClick, 
  FetchUsers, 
  InputLogger, 
  LoadingExample, 
  SearchFilter, 
  TitleCounter, 
  ToggleText, 
  UserList,
  Timer
} from "./components/task";
import AutoCounter from "./components/counter";
import SearchUserList from "./components/search";
import ToggleApiData from "./components/toggle";
import RandomQuote from "./components/random";

function App() {
  return (
    <div>
      <Counter />
      <InputLogger />
      <TitleCounter />
      <FetchUsers />
      <UserList />
      <FetchOnClick />
      <Timer />
      <ToggleText />
      <SearchFilter />
      <FetchOnEffectClick />
      <LoadingExample />
      <AutoCounter />
      <SearchUserList />
      <ToggleApiData />
      <RandomQuote />
    </div>
  );
}

export default App;
