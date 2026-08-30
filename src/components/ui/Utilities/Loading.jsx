import React from 'react';

const Loading = ({ size = 'lg', className = '' }) => {
  const sizes = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div
      className={`flex min-h-screen items-center justify-center ${className}`}
    >
      <div
        className={`${sizes[size]} animate-spin rounded-full border-4 border-gray-200 border-t-[#73BFA1]`}
      />
    </div>
  );
};

export default Loading;
