import "./App.css";
import ProfileCard from "./components/ProfileCard/ProfileCard";

function App() {
  return (
    <div className="app">
      <div className="background">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <ProfileCard />
    </div>
  );
}

export default App;