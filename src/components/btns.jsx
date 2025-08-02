export default function ButtonsSection({ onReset, onLoadExample }) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="btns">
      <button
        onClick={onLoadExample}
        className="bg-amber-500 text-white p-2 border-2 border-darker rounded-[16px] cursor-pointer"
      >
        Load Example
      </button>
      <button
        onClick={onReset}
        className="bg-red-500 text-white border-2 border-darker rounded-[16px] p-2 cursor-pointer"
      >
        Reset
      </button>
      <button
        onClick={handlePrint}
        className="bg-green-400 text-white border-2 border-darker rounded-[16px] p-2 cursor-pointer"
      >
        Print CV
      </button>
    </div>
  );
}
