import React, { useRef } from 'react';
import { useTextField, type AriaTextFieldProps } from 'react-aria';

interface InputProps extends AriaTextFieldProps {
  label?: string;
  error?: string;
  icon?: string;
  className?: string;
  type?: string;
}

export const Input: React.FC<InputProps> = (props) => {
  const {
    label,
    error,
    icon,
    className = '',
  } = props;

  const ref = useRef<HTMLInputElement>(null);
  const { labelProps, inputProps, descriptionProps, errorMessageProps } = useTextField(
    props,
    ref
  );

  return (
    <div className="space-y-1.5 w-full text-left">
      {label && (
        <label {...labelProps} className="block text-[13px] font-medium text-[#9dabb9] ml-1 uppercase tracking-wider">
          {label}
        </label>
      )}
      <div className="relative group">
        {icon && (
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-[#9dabb9] text-xl">
            {icon}
          </span>
        )}
        <input
          {...inputProps}
          ref={ref}
          className={`
            w-full bg-input-bg border border-white/10 rounded-xl px-4 py-4 text-white
            focus:border-primary focus:ring-1 focus:ring-primary transition-all outline-none text-base
            placeholder:text-[#9dabb9]/40
            ${icon ? 'pl-11' : ''}
            ${error ? 'border-red-500' : ''}
            ${className}
          `}
        />
      </div>
      {props.description && (
        <p {...descriptionProps} className="text-xs text-[#9dabb9] ml-1">
          {props.description}
        </p>
      )}
      {error && (
        <p {...errorMessageProps} className="text-xs text-red-500 ml-1">
          {error}
        </p>
      )}
    </div>
  );
};
