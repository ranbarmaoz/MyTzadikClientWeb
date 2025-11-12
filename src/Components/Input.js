import React, { useState, useEffect, useRef } from "react";

/**
 * Nice styled input component
 *
 * Props:
 * - label: string
 * - value: string (controlled) or omit for uncontrolled
 * - defaultValue: string for uncontrolled initial value
 * - onChange: function(newValue)
 * - placeholder: string
 * - type: string ('text' | 'password' | 'email' | etc.)
 * - name: string
 * - error: string (error message shown)
 * - clearable: boolean (show clear button)
 * - showPasswordToggle: boolean (show eye icon for password fields)
 * - icon: React node (optional left-side icon)
 * - className: string
 * - style: object
 */
export default function Input(props) {
    const {
        label,
        value,
        defaultValue = "",
        onChange,
        placeholder,
        type = "text",
        name,
        error,
        clearable = true,
        showPasswordToggle = true,
        icon,
        className,
        style,
        ...rest
    } = props;

    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState(
        isControlled ? value : defaultValue
    );
    const currentValue = isControlled ? value : internalValue;

    useEffect(() => {
        if (isControlled) return;
        // keep internal synced if defaultValue changes (rare)
        setInternalValue(defaultValue);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultValue]);

    useEffect(() => {
        // if externally controlled value changes, nothing to do (currentValue reads it)
    }, [value]);

    const inputRef = useRef(null);
    const [focused, setFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    function handleChange(e) {
        const next = e.target.value;
        if (!isControlled) setInternalValue(next);
        if (typeof onChange === "function") onChange(next);
    }

    function handleClear() {
        if (!isControlled) setInternalValue("");
        if (typeof onChange === "function") onChange("");
        inputRef.current?.focus();
    }

    function togglePassword() {
        setShowPassword((s) => !s);
        inputRef.current?.focus();
    }

    const hasValue = (currentValue || "").length > 0;
    const effectiveType =
        type === "password" && showPassword ? "text" : type;

    // Styling (simple CSS-in-JS)
    const colors = {
        border: error ? "#e06b6b" : focused ? "#6a9cff" : "#d1d7e0",
        background: "#ffffff",
        text: "#222",
        placeholder: "#96a0b3",
        errorText: "#e06b6b",
        shadow: focused ? "0 6px 18px rgba(105,139,255,0.12)" : "none",
    };

    const containerStyle = {
        display: "flex",
        flexDirection: "column",
        gap: 6,
        fontFamily: "Inter, Roboto, system-ui, -apple-system, 'Segoe UI', sans-serif",
        width: "100%",
        ...style,
    };

    const labelStyle = {
        fontSize: 13,
        color: "#4b5563",
        userSelect: "none",
    };

    const fieldStyle = {
        display: "flex",
        alignItems: "center",
        gap: 8,
        borderRadius: 10,
        padding: "10px 12px",
        border: `1px solid ${colors.border}`,
        background: colors.background,
        boxShadow: colors.shadow,
        transition: "all 160ms ease",
    };

    const iconWrapperStyle = {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#6b7280",
        width: 20,
        height: 20,
        flexShrink: 0,
    };

    const inputStyle = {
        flex: 1,
        border: "none",
        outline: "none",
        fontSize: 15,
        color: colors.text,
        background: "transparent",
        padding: 0,
        margin: 0,
    };

    const rightControlsStyle = {
        display: "flex",
        gap: 8,
        alignItems: "center",
    };

    const controlButtonStyle = {
        background: "transparent",
        border: "none",
        cursor: "pointer",
        padding: 6,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#6b7280",
        borderRadius: 6,
    };

    const errorStyle = {
        marginTop: 2,
        fontSize: 12,
        color: colors.errorText,
    };

    // Default icon (magnifier) if no icon provided (subtle decorative)
    const DefaultIcon = (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );

    const Eye = (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );

    const EyeOff = (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M17.94 17.94A10.94 10.94 0 0112 20c-6 0-10-8-10-8a18.8 18.8 0 014.32-5.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M1 1l22 22" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
    );

    return (
        <div className={className} style={containerStyle}>
            {label ? (
                <label style={labelStyle} htmlFor={name}>
                    {label}
                </label>
            ) : null}

            <div
                style={{
                    ...fieldStyle,
                    borderColor: colors.border,
                }}
            >
                {icon ? (
                    <div style={iconWrapperStyle}>{icon}</div>
                ) : (
                    <div style={{ ...iconWrapperStyle, opacity: 0.9 }}>
                        {DefaultIcon}
                    </div>
                )}

                <input
                    id={name}
                    name={name}
                    ref={inputRef}
                    value={currentValue}
                    onChange={handleChange}
                    placeholder={placeholder}
                    type={effectiveType}
                    style={inputStyle}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    aria-invalid={!!error}
                    aria-describedby={error ? `${name}-error` : undefined}
                    {...rest}
                />

                <div style={rightControlsStyle}>
                    {clearable && hasValue ? (
                        <button
                            type="button"
                            onClick={handleClear}
                            aria-label="Clear input"
                            style={controlButtonStyle}
                            title="Clear"
                        >
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                        </button>
                    ) : null}

                    {type === "password" && showPasswordToggle ? (
                        <button
                            type="button"
                            onClick={togglePassword}
                            aria-label={showPassword ? "Hide password" : "Show password"}
                            style={controlButtonStyle}
                            title={showPassword ? "Hide" : "Show"}
                        >
                            {showPassword ? EyeOff : Eye}
                        </button>
                    ) : null}
                </div>
            </div>

            {error ? (
                <div id={`${name}-error`} style={errorStyle}>
                    {error}
                </div>
            ) : null}
        </div>
    );
}