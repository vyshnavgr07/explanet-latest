import React, { useState } from "react";
import DeleteConfirmationModal from "../DeleteConfirmationModal";


const mockCourses = [
  {
    id: 1,
    name: "Apple Watch",
    price: 599,
    quantity: 1,
    image: "/dd1.png",
  },
  {
    id: 2,
    name: "iMac 27\"",
    price: 2499,
    quantity: 1,
    image: "/dd1.png",
  },
  {
    id: 3,
    name: "iPhone 12",
    price: 999,
    quantity: 1,
    image: "/dd1.png",
  },
];


const CoursesTable = () => {
  const [courses, setCourses] = useState(mockCourses);
  const [showModal, setShowModal] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  const handleDelete = (course) => {
    setSelectedCourse(course);
    setShowModal(true);
  };

  const confirmDelete = () => {
    setCourses(prev => prev.filter(c => c.id !== selectedCourse.id));
    setShowModal(false);
    setSelectedCourse(null);
  };

  return (
    <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
      <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
          <tr>
            <th className="px-16 py-3"><span className="sr-only">Image</span></th>
            <th className="px-6 py-3">Course</th>
            <th className="px-6 py-3">Qty</th>
            <th className="px-6 py-3">Price</th>
            <th className="px-6 py-3">Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map(course => (
            <tr key={course.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
              <td className="p-4">
                <img src={course.image} className="w-16 md:w-32 max-w-full max-h-full" alt={course.name} />
              </td>
              <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                {course.name}
              </td>
              <td className="px-6 py-4">
                <input
                  type="number"
                  className="bg-gray-50 w-14 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block px-2.5 py-1 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                  value={course.quantity}
                  min={1}
                  onChange={(e) => {
                    const qty = Math.max(1, parseInt(e.target.value));
                    setCourses(prev =>
                      prev.map(c => c.id === course.id ? { ...c, quantity: qty } : c)
                    );
                  }}
                />
              </td>
              <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                ${course.price}
              </td>
              <td className="px-6 py-4">
                <button
                  onClick={() => handleDelete(course)}
                  className="font-medium text-red-600 dark:text-red-500 hover:underline"
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <DeleteConfirmationModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={confirmDelete}
        title={`Delete "${selectedCourse?.name}"?`}
        description="This action cannot be undone. Are you sure you want to remove this course?"
      />
    </div>
  );
};

export default CoursesTable;
