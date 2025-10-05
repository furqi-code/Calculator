export function Keys({ handleClicked }) {
  const buttons = [
    "+",
    "-",
    "*",
    "/",
    "7",
    "8",
    "9",
    "4",
    "5",
    "6",
    "1",
    "2",
    "3",
    "0",
    ".",
    "X",
    "C",
    "=",
  ];
  const operations = ["+", "-", "*", "/"];

  return (
    <>
      <div class="grid grid-cols-4 gap-4">
        {buttons.map((char) => (
          <div className="mb-2">
            <button
              className={`nums rounded shadow hover: cursor-grab 
                ${char === "=" && "equal"} ${char === "C" && "clearr"}
                ${char === "X" && "backspace"} ${operations.includes(char) && "operation"}`}
              onClick={() => handleClicked(char)}
            >
              {char}
            </button>
          </div>
        ))}
      </div>
    </>
  );
}
