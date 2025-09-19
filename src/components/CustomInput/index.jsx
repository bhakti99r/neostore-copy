/* eslint-disable react/display-name */
/* eslint-disable react/prop-types */
import { forwardRef } from "react";

export const CustomInput = forwardRef(
  (
    {
      label,
      error,
      type = "text",
      placeholder,
      maxLength = 40,
      // isRequired = true,
      ...rest
    },
    ref
  ) => {
    return (
      <div className="input-field-container">
        {label && (
          <label className="input-field-label">
            {label}
            {/* {isRequired && <span className="required-tag">*</span>} */}
          </label>
        )}

        <div className="input-field-wrapper">
          <input
            ref={ref}
            type={type}
            className="input-field"
            placeholder={placeholder}
            // onBlur={handleblur}
            maxLength={maxLength}
            {...rest}
          />
        </div>
        {error && <p className="input-field-message">{error.message}</p>}
      </div>
    );
  }
);
