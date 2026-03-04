import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  type = 'button', 
  ...props 
}) => {
  return (
    <button type={type} {...props}>
      {children}
    </button>
  );
};
