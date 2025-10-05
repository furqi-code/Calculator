export function Input({text}) {
  return (
    <>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Arithmetic Operation"
          value={text}
          readOnly
        />
      </div>
    </>
  );
}
