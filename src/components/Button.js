import React from 'react';
import PropTypes from 'prop-types';

export function Button({ children, onClick, variant = 'primary', disabled }) {
  var className = 'btn btn-' + variant;
  if (disabled) {
    className += ' btn-disabled';
  }
  
  return React.createElement(
    'button',
    {
      className: className,
      onClick: onClick,
      disabled: disabled
    },
    children
  );
}

Button.propTypes = {
  children: PropTypes.node.isRequired,
  onClick: PropTypes.func,
  variant: PropTypes.oneOf(['primary', 'secondary', 'danger']),
  disabled: PropTypes.bool
};
