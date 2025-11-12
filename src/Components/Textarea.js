import React, { useEffect } from "react";

/*
    Textarea component styled like a modern input.
    Props:
        - id, label, value, onChange, placeholder
        - rows (default 4)
        - error (string or boolean) -> shows error styling/text
        - helper (helper text under the textarea)
        - resize ('none' | 'vertical' | 'horizontal' | 'both') default 'vertical'
        - disabled (boolean)
        - className (extra classes)
        - ...rest (other textarea props)
*/

export default function Textarea({
    id,
    label,
    value,
    onChange,
    placeholder,
    rows = 4,
    error = "",
    helper = "",
    resize = "vertical",
    disabled = false,
    className = "",
    ...rest
}) {
    useEffect(() => {
        if (document.getElementById("gt-textarea-styles")) return;
        const css = `
            .gt-textarea-wrapper { display: flex; flex-direction: column; gap: 6px; font-family: inherit; }
            .gt-textarea-label { font-size: 13px; color: #222; user-select: none; }
            .gt-textarea-field {
                padding: 10px 12px;
                border: 1px solid #d0d5dd;
                border-radius: 8px;
                background: #fff;
                color: #111;
                font-size: 14px;
                line-height: 1.4;
                outline: none;
                transition: box-shadow .12s ease, border-color .12s ease;
                min-height: 88px;
                width: 100%;
                box-sizing: border-box;
            }
            .gt-textarea-field:focus {
                border-color: #5b7cff;
                box-shadow: 0 6px 18px rgba(91,124,255,0.12), 0 0 0 4px rgba(91,124,255,0.08);
            }
            .gt-textarea-field.error {
                border-color: #e04444;
                box-shadow: 0 0 0 4px rgba(224,68,68,0.06);
            }
            .gt-textarea-field[disabled] {
                background: #f6f7fb;
                color: #9aa3b2;
                cursor: not-allowed;
                opacity: 0.95;
            }
            .gt-textarea-row { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
            .gt-textarea-helper { font-size: 12px; color: #6b7280; }
            .gt-textarea-error-text { font-size: 12px; color: #e04444; }
        `;
        const style = document.createElement("style");
        style.id = "gt-textarea-styles";
        style.appendChild(document.createTextNode(css));
        document.head.appendChild(style);
    }, []);

    const textareaClass = `gt-textarea-field ${error ? "error" : ""} ${className}`.trim();

    return (
        <div className="gt-textarea-wrapper">
            {label && (
                <label className="gt-textarea-label" htmlFor={id}>
                    {label}
                </label>
            )}

            <textarea
                id={id}
                className={textareaClass}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                rows={rows}
                disabled={disabled}
                //style={{ ["--resize"]: resize }} // css var not strictly required; we set resize below
                style={{ resize, ...(disabled ? { cursor: "not-allowed" } : {}) }}
                {...rest}
                // apply resize via inline style because CSS var support may vary in some setups
                // but keep it simple:
            />

            <div className="gt-textarea-row">
                <div className="gt-textarea-helper">{!error ? helper : null}</div>
                <div className="gt-textarea-error-text">{error ? error : null}</div>
            </div>
        </div>
    );
}