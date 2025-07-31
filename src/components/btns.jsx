export default function ButtonsSection() {
  return (
    <div className="btns">
      <button
        name="loadExample"
        className="bg-amber-500 text-white  p-2 border-2 border-darker rounded-[16px] cursor-pointer"
      >
        Load Example
      </button>
      <button
        name="resetBtn"
        className="bg-red-500 text-white border-2 border-darker rounded-[16px] p-2 cursor-pointer"
      >
        Reset
      </button>
      <button
        name="printBtn"
        className="bg-green-400 text-white border-2 border-darker rounded-[16px] p-2 cursor-pointer"
      >
        Print CV
      </button>
    </div>
  );
}
