import React from "react";
import { useModal } from "../../hooks/useModal";
import { Modal } from "../ui/modal";
import Button from "../ui/button/Button";

interface Course {
  id: string;
  title: string;
  instructor: string;
  status: "Active" | "Completed";
}

interface StudentCourseCardProps {
  courses: Course[];
  onUpdate: (updatedCourses: Course[]) => void;
}

export default function StudentCourseCard({
  courses,
  onUpdate,
}: StudentCourseCardProps) {
  const { isOpen, openModal, closeModal } = useModal();

  const handleRemove = (id: string) => {
    const updatedCourses = courses.filter((course) => course.id !== id);
    onUpdate(updatedCourses);
  };

  return (
    <div className="p-5 border border-gray-200 rounded-2xl dark:border-gray-800 lg:p-6">
      <div className="flex justify-between items-start mb-4">
        <h4 className="text-lg font-semibold text-gray-800 dark:text-white/90">
          Enrolled Courses
        </h4>
        <Button size="sm" variant="outline" onClick={openModal}>
          Manage
        </Button>
      </div>

      {courses.length === 0 ? (
        <p className="text-sm text-gray-500">No courses enrolled.</p>
      ) : (
        <ul className="space-y-4">
          {courses.map((course) => (
            <li
              key={course.id}
              className="flex justify-between items-center border-b pb-2"
            >
              <div>
                <p className="text-sm font-medium text-gray-800 dark:text-white">
                  {course.title}
                </p>
                <p className="text-xs text-gray-500">
                  Instructor: {course.instructor} | Status: {course.status}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal isOpen={isOpen} onClose={closeModal} className="max-w-[600px] m-4">
        <div className="p-6 bg-white dark:bg-gray-900 rounded-2xl">
          <h4 className="mb-4 text-xl font-semibold text-gray-800 dark:text-white/90">
            Manage Enrolled Courses
          </h4>
          {courses.length === 0 ? (
            <p className="text-sm text-gray-500">No courses to manage.</p>
          ) : (
            <ul className="space-y-4">
              {courses.map((course) => (
                <li
                  key={course.id}
                  className="flex justify-between items-center border-b pb-2"
                >
                  <div>
                    <p className="text-sm font-medium text-gray-800 dark:text-white">
                      {course.title}
                    </p>
                    <p className="text-xs text-gray-500">
                      Instructor: {course.instructor}
                    </p>
                  </div>
                  <Button
                    size="sm"
                    variant="danger"
                    onClick={() => handleRemove(course.id)}
                  >
                    Remove
                  </Button>
                </li>
              ))}
            </ul>
          )}

          <div className="flex justify-end mt-6">
            <Button size="sm" onClick={closeModal}>
              Done
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
