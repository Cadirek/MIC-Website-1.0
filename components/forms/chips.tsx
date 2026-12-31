/** Rounded choices. "radio" allows one answer, "checkbox" allows several. */
export function Chips({
  name,
  options,
  type = "radio",
}: {
  name: string;
  options: string[];
  type?: "radio" | "checkbox";
}) {
  return (
    <div className="chs">
      {options.map((option) => (
        <label className="ch" key={option}>
          <input type={type} name={name} value={option} />
          <span>{option}</span>
        </label>
      ))}
    </div>
  );
}
