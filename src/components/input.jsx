export default function Input({ name, placeholder, type, className = "" }) {
  return (
    <input
      className={`bg-lighter border-2 border-darker rounded-[16px] p-2 ${className}`}
      type={type}
      name={name}
      placeholder={placeholder}
    ></input>
  );
}
