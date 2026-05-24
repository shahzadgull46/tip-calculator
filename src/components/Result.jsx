
const Result = (props)=>{
 const {tipAmount,totalBill,perPerson,reset} =props
return(
    <div className="bg-slate-800 h-fit m-2 p-4 rounded-lg flex flex-col space-y-4">
          <h1 className="font-bold text-gray-300 text-3xl ">Results</h1>

          <div className="flex justify-between">
            <p className="font-bold text-xl text-gray-300">Tip amount:</p>

            <span className="font-bold text-xl text-white">Rs: {(tipAmount || 0).toFixed(2)}</span>
          </div>
          <div className="flex justify-between ">
            <p className="font-bold text-xl text-gray-300">Total bill:</p>
            <span className="font-bold text-xl text-white">Rs: {(totalBill || 0).toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <p className="font-bold text-xl text-gray-300">Per person:</p>
            <span className="font-bold text-xl text-white">Rs: {(perPerson || 0).toFixed(2)}</span>
          </div>
          <div className="mt-6">
            <button
              aria-label="Reset calculator"
              className="bg-orange-400 p-2 w-full  rounded-lg font-bold cursor-pointer"
              onClick={() => reset()}
            >
              {" "}
              Reset
            </button>
          </div>
        </div>
)
}
export default Result;