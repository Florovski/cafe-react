import React from 'react';

const TextInput = React.forwardRef(({ label, name, register, errors, type = 'text', placeholder }, ref) => {
  const registration = register ? register(name) : {};
  
  return (
    <div className="form-group">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type={type}
        ref={ref}
        {...registration}
        placeholder={placeholder}
        className={`rounded-input ${errors && errors[name] ? 'input-error' : ''}`}
      />
      {errors && errors[name] && <p className="error-message">{errors[name].message}</p>}
    </div>
  );
});

export default TextInput;
