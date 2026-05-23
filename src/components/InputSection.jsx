const InputSection = (props) => {
  const {
    billAmount,
    setbillAmount,
    settipPercentage,
    tipPercentage,
    peoples,
    seterror,
    setpeoples,
    error,
  } = props;
  return (
    <div className="bg-slate-200 h-fit m-2  p-4 md:p-6 rounded-lg space-y-4">
      <div className="p-2 ">
        <label className="font-bold ">Bill amount:</label>
        <input
          className="w-full border-2 p-1 text-xl font-bold rounded-lg focus:outline-none focus:ring-2"
          type="number" min={"0"}
          value={billAmount}
          onChange={(e) => {
            setbillAmount(e.target.value);
          }}
        />

        {billAmount <= 0 && billAmount !== "" && (
    <p className="text-red-500 text-sm mt-1">
      Bill amount must be greater than 0
    </p>
  )}
      </div>
      <div className="p-4 ">
        <label className="font-bold ">Select tip:</label>
        <div className=" grid grid-cols-2 md:grid-cols-3  gap-4.5 ">
          <button
            className={`p-2 rounded-lg cursor-pointer hover:scale-105 transition ${
              tipPercentage == 10 ? "bg-orange-500 text-white" : "bg-blue-400 "
            }`}
            onClick={() => settipPercentage(10)}
          >
            10%
          </button>
          <button
            className={`p-2 rounded-lg cursor-pointer hover:scale-105 transition ${
              tipPercentage == 15 ? "bg-orange-500 text-white" : "bg-blue-400"
            }`}
            onClick={() => settipPercentage(15)}
          >
            15%
          </button>
          <button
            className={`p-2 rounded-lg cursor-pointer hover:scale-105 transition ${
              tipPercentage == 20 ? "bg-orange-500 text-white" : "bg-blue-400"
            }`}
            onClick={() => settipPercentage(20)}
          >
            20%
          </button>
          <input
            placeholder="Custom"
            type="number" min={"0"}
            className=" border-2 p-2 rounded-lg text-xl font-bold focus:outline-none focus:ring-2"
            value={tipPercentage}
            onChange={(e) => {
              settipPercentage(e.target.value);
            }}
          />
          {
  tipPercentage < 0 && (
    <p className="text-red-500 text-sm">
      Tip cannot be negative
    </p>
  )
}
        </div>
      </div>
      <div className="p-2 ">
        <label className="font-bold ">Number of people:</label>
        <input
          className=" border-2 p-1 rounded-lg text-xl font-bold focus:outline-none focus:ring-2 w-full"
          type="number"
          value={peoples}
          onChange={(e) => {
            if (e.target.value<=0 && e.target.value !=="") {
              seterror(true);
            } else seterror(false);

            setpeoples(e.target.value);
          }}
        />
        {error && <h2 className="text-red-500 text-sm mt-1">People can not be zero</h2>}
      </div>
    </div>
  );
};
export default InputSection;
