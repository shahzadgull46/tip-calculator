import { useState } from "react";
import Result from "./components/Result";
import InputSection from "./components/InputSection";

const App = () => {
  const [billAmount, setbillAmount] = useState("");
  const [tipPercentage, settipPercentage] = useState("");
  const [peoples, setpeoples] = useState("");
  const [error, seterror] = useState(false);

  const bill = Math.max(0, Number(billAmount) || 0);
const tip = Math.max(0, Number(tipPercentage) || 0);
const people = Math.max(1, Number(peoples) || 1);

const tipAmount = (bill * tip) / 100;
const totalBill = bill + tipAmount;
const perPerson = totalBill / people;


  const reset = () => {
    setbillAmount("");
    settipPercentage("");
    setpeoples("");
    seterror(false);
  };
  return (
    <div className="h-screen bg-slate-900 p-4 flex flex-col items-center justify-center space-y-4 ">
      <div className="flex flex-col items-center">
        <h1 className="text-4xl font-bold text-white mb-2">Tip calculator</h1>
        <h2 className="text-lg text-white/80 mb-6">Split bills easily with friends</h2>
      </div>
      <div className=" h-fit w-full max-w-4xl bg-white shadow-2xl rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 ">
        <div>
          <InputSection
            billAmount={billAmount}
            setbillAmount={setbillAmount}
            tipPercentage={tipPercentage}
            settipPercentage={settipPercentage}
            peoples={peoples}
            setpeoples={setpeoples}
            error={error}
            seterror={seterror}
          />
        </div>
        <div>
          <Result
            tipAmount={tipAmount}
            totalBill={totalBill}
            perPerson={perPerson}
            reset={reset}
          />
        </div>
      </div>
    </div>
  );
};
export default App;
