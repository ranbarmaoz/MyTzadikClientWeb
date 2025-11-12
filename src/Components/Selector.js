import { palette } from '../Hooks/themeSignal';

const Selector = ({ label, options, value, onChange, style }) => {  

  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      margin: "8px 0",
    },
    label: {
      fontSize: "14px",
      color: palette.value.textSecondary,
    },
    select: {
      padding: "8px 12px",
      borderRadius: palette.value.borderRadius,
      border: palette.value.border,
      backgroundColor: palette.value.surface,
      color: palette.value.text,
      fontSize: "14px",
      outline: "none",
      cursor: "pointer",
    },
  };

  return (
    <div style={{ ...styles.container, ...style }}>
      {label && <label style={styles.label}>{label}</label>}
      <select
        style={styles.select}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Selector;
