import "./App.css";
import LineChart from "./Components/LineChart/LineChart";
import Navbar from "./Components/Navbar/Navbar/Navbar";
import PriceOptions from "./Components/Navbar/PriceOptions/PriceOptions";
import Phones from "./Components/Phones/Phones";

function App() {
  return (
    <>
      <div className="w-7xl mx-auto">
        <Navbar></Navbar>
        <PriceOptions></PriceOptions>
        <LineChart></LineChart>
        <Phones></Phones>
      </div>
    </>
  );
}

export default App;
