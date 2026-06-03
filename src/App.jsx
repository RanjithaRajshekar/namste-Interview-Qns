import "./App.css";
import { Routes, Route, NavLink } from "react-router-dom";
import AcronymGenerator from "./components/AcronymGenerator";
import ChipsInput from "./components/ChipsInput";
import EvenOrOddChecker from "./components/EvenOdd";
import RecipeFilterApp from "./components/FilterApp";
import ProgressBarNew1 from "./components/ProgressBarNew1";
import ProgressBar from "./components/ProgressBar";
import TogglePassword from "./components/TogglePassword";
import AutoSaveInput from "./components/AutoSaveInput";
import Greeting from "./components/Greeting";
import TabSwitcher from "./components/TabSwitcher";
import ConfirmationModal from "./components/ConfirmationModal";
import GuessTheNumber from "./components/GuessTheNumber";
import FaqAccordion from "./components/FaqAccordion";
import AgeCalculator from "./components/AgeCalculator";
import CharacterCount from "./components/CharacterCount";
import GetWeekday from "./components/GetWeekday";

function App() {
  // const bars = [5, 10, 20, 50, 80, 100];

  // const items = [
  //   {
  //     title: "JavaScript Basics",
  //     content: "Learn variables, functions, and loops in JavaScript.",
  //   },
  //   {
  //     title: "React.js Overview",
  //     content: "Understand components, state, and props in React.",
  //   },
  //   {
  //     title: "Node.js",
  //     content: "Basics of server-side development with Node.js.",
  //   },
  //   {
  //     title: "Full-Stack Development",
  //     content: "Build full-stack apps with React and Node.js.",
  //   },
  // ];

  return (
    <>
      <h1>React MYini App</h1>
      <nav style={{ display: "flex", gap: "10px" }}>
        <NavLink
          to="/togglepassword"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Toggle Password
        </NavLink>
        <NavLink
          to="/evenoroddchecker"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Even Or Odd Checker
        </NavLink>
        <NavLink
          to="/progressbar"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Progress Bar New
        </NavLink>
        <NavLink
          to="/progressbarnew1"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Progress Bar New 1
        </NavLink>
        <NavLink
          to="/chipsinput"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Chips Input
        </NavLink>
        <NavLink
          to="/recipefilterapp"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Recipe Filter App
        </NavLink>
        <NavLink
          to="/acronymgenerator"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Acronym Generator
        </NavLink>
        <NavLink
          to="/autosaveinput"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Auto Save Input
        </NavLink>
        <NavLink
          to="/greeting"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Greetings Based on curent time
        </NavLink>
        <NavLink
          to="/tabswitcher"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Tab Switcher
        </NavLink>
        <NavLink
          to="/confirmationmodal"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Confirmation Modal
        </NavLink>
        <NavLink
          to="/guessthenumber"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Guess The Number Game
        </NavLink>
        <NavLink
          to="/faqaccordion"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          FAQ Accordion
        </NavLink>
        <NavLink
          to="/agecalculator"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Age Caluclator
        </NavLink>
        <NavLink
          to="/charactercount"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Character Count
        </NavLink>
        <NavLink
          to="/getweekday"
          className={({ isActive }) => (isActive ? "active link" : "link")}
        >
          Get Week day
        </NavLink>
      </nav>
      <Routes>
        <Route path="/togglepassword" element={<TogglePassword />} />
        <Route path="/evenoroddchecker" element={<EvenOrOddChecker />} />
        <Route path="/progressbar" element={<ProgressBar />} />
        <Route path="/progressbarnew1" element={<ProgressBarNew1 />} />
        <Route path="/chipsinput" element={<ChipsInput />} />
        <Route path="/recipefilterapp" element={<RecipeFilterApp />} />
        <Route path="/acronymgenerator" element={<AcronymGenerator />} />
        <Route path="/autosaveinput" element={<AutoSaveInput />} />
        <Route path="/greeting" element={<Greeting />} />
        <Route path="/tabswitcher" element={<TabSwitcher />} />
        <Route path="/confirmationmodal" element={<ConfirmationModal />} />
        <Route path="/GuessTheNumber" element={<GuessTheNumber />} />
        <Route path="/faqaccordion" element={<FaqAccordion />} />
        <Route path="/agecalculator" element={<AgeCalculator />} />
        <Route path="/charactercount" element={<CharacterCount />} />
        <Route path="/getweekday" element={<GetWeekday />} />
      </Routes>
    </>
  );
}

export default App;
