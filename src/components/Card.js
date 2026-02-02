import React from 'react';
import PropTypes from 'prop-types';

export function Card({ children, title, footer }) {
  return React.createElement(
    'div',
    { className: 'card' },
    title && React.createElement('div', { className: 'card-header' }, title),
    React.createElement('div', { className: 'card-body' }, children),
    footer && React.createElement('div', { className: 'card-footer' }, footer)
  );
}

Card.propTypes = {
  children: PropTypes.node.isRequired,
  title: PropTypes.string,
  footer: PropTypes.node
};
