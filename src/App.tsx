import "./App.css";
import Time from "./components/Time";

function App() {
  return (
    <>
      <Time />
      <hr />
      <Time showDate />
      <hr />
      <Time
        showDate
        morning="#6a19a8"
        day="#9c0b23"
        night="#18191c"
        fontColor="#05fc11"
        fontFamily="Times New Roman"
        fontSize={32}
      />
    </>
  );
}

export default App;
