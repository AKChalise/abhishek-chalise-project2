export default function Cell({
    row,
    col,
    value,
    readOnly,
    onClick,
    isInvalid,
    isSelected
  }) {
    return (
      <input
        className={`cell 
          r-${row} 
          c-${col}
          ${readOnly ? "cell-readonly" : ""} 
          ${isInvalid ? "cell-invalid" : ""} 
          ${isSelected ? "cell-selected" : ""}`
        }
        type="text"
        maxLength={1}
        value={value === 0 ? "" : value}
        onClick={onClick}
  
        // Disable direct typing — keyboard handler controls input instead
        onChange={() => {}}
  
        // Prevent editing in input (we control everything in context)
        readOnly
      />
    );
  }
  