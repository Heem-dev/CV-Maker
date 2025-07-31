export default function Input({
  name,
  placeholder,
  type,
  className = "",
  min,
  max,
}) {
  return (
    <input
      className={`bg-lighter border-2  border-darker rounded-[16px] p-2 ${className}`}
      type={type}
      name={name}
      min={min}
      max={max}
      placeholder={placeholder}
    ></input>
  );
}
