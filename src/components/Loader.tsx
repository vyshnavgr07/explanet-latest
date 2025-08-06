import React from 'react';
import { PropagateLoader } from 'react-spinners';

const Loader = ({ isOpen }) => {
  if (!isOpen) return null; 

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center backdrop-blur-sm bg-black/20">
      <PropagateLoader color="#0052AA" />
    </div>
  );
};

export default Loader;
