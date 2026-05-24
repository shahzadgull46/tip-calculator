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
        <label htmlFor="bill" className="font-bold ">
          Bill amount:
        </label>
        <input
          id="bill"
          className="w-full border-2 p-1 text-xl font-bold rounded-lg focus:outline-none focus:ring-2"
          type="number"
          min={"0"}
          value={billAmount}
          onChange={(e) => {
            setbillAmount(e.target.value);
          }}
        />

        {Number(billAmount) <= 0 && billAmount !== "" && (
          <p className="text-red-500 text-sm mt-1">
            Bill amount must be greater than 0
          </p>
        )}
      </div>
      <div className="p-4 ">
        <label className="font-bold ">Select tip:</label>
        <div className=" grid grid-cols-2 md:grid-cols-3  gap-4.5 ">
          <button
            aria-label="Select 10 percent tip"
            className={`p-2 rounded-lg cursor-pointer hover:scale-105 transition ${
              tipPercentage == 10 ? "bg-orange-500 text-white" : "bg-blue-400 "
            }`}
            onClick={() => settipPercentage(10)}
          >
            10%
          </button>
          <button
            aria-label="Select 15 percent tip"
            className={`p-2 rounded-lg cursor-pointer hover:scale-105 transition ${
              tipPercentage == 15 ? "bg-orange-500 text-white" : "bg-blue-400"
            }`}
            onClick={() => settipPercentage(15)}
          >
            15%
          </button>
          <button
            aria-label="Select 20 percent tip"
            className={`p-2 rounded-lg cursor-pointer hover:scale-105 transition ${
              tipPercentage == 20 ? "bg-orange-500 text-white" : "bg-blue-400"
            }`}
            onClick={() => settipPercentage(20)}
          >
            20%
          </button>
          <label htmlFor="custom-tip" className="sr-only">
            Custom tip percentage
          </label>
          <input
            placeholder="Custom"
            id="custom-tip"
            type="number"
            min={"0"}
            max={"100"}
            className=" border-2 p-2 rounded-lg text-xl font-bold focus:outline-none focus:ring-2"
            value={tipPercentage}
            onChange={(e) => {
              const value = e.target.value;
              if (value > 100) {
                return;
              }

              settipPercentage(value);
            }}
          />

          {tipPercentage < 0 && (
            <p className="text-red-500 text-sm">Tip cannot be negative</p>
          )}
        </div>
      </div>
      <div className="p-2 ">
        <label htmlFor="people" className="font-bold ">
          Number of people:
        </label>
        <input
          id="people"
          step={"1"}
          className=" border-2 p-1 rounded-lg text-xl font-bold focus:outline-none focus:ring-2 w-full"
          type="number"
          min={"1"}
          value={peoples}
          onChange={(e) => {
            if (e.target.value <= 0 && e.target.value !== "") {
              seterror(true);
            } else seterror(false);

            setpeoples(e.target.value);
          }}
        />
        {error && (
          <h2 className="text-red-500 text-sm mt-1">People can not be zero</h2>
        )}
      </div>
    </div>
  );
};
export default InputSection;
