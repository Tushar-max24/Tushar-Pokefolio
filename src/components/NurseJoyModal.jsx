import React from "react";

const NurseJoyModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-lg max-w-md">
        <div className="flex items-center gap-4">
          <img src="/assets/nurse-joy.png" alt="Nurse Joy" className="w-20" />
          <div>
            <h2 className="text-xl font-bold text-pink-600">Hi Trainer!</h2>
            <p>Need help? Explore each section using the navigation bar above. 🧭</p>
          </div>
        </div>
        <button onClick={onClose} className="mt-4 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600">
          Close
        </button>
      </div>
    </div>
  );
};

export default NurseJoyModal;
