import React from 'react';
import PropTypes from 'prop-types';

export function Input({ type = 'text', value, onChange, placeholder, disabled }) {
  return React.createElement('input', {
    type: type,
    value: value,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    className: 'form-input'
  });
}

Input.propTypes = {
  type: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  placeholder: PropTypes.string,
  disabled: PropTypes.bool
};
