import React from 'react';
import Button from '../../../components/ui/button/Button';
import { useNavigate } from 'react-router';
import DataTable from '../../../components/tables/BasicTables/BasicTableOne';
import { Book } from 'lucide-react';

interface Course {
  id: number;
  image: string;
  title: string;
  instructor: string;
  status: string;
  price: string;
}

const Courses = () => {
  const navigate = useNavigate();

  const courses: Course[] = [
    {
      id: 1,
      image: "/dd1.png",
      title: "React for Beginners",
      instructor: "John Doe",
      status: "Active",
      price: "$49",
    },
    {
      id: 2,
      image: "/dd1.png",
      title: "Node.js Masterclass",
      instructor: "Jane Smith",
      status: "Draft",
      price: "$59",
    },
    {
      id: 3,
      image: "/dd1.png",
      title: "Advanced CSS",
      instructor: "Chris Johnson",
      status: "Archived",
      price: "$39",
    },
    {
      id: 4,
      image: "/dd1.png",
      title: "TypeScript Essentials",
      instructor: "Emily Davis",
      status: "Active",
      price: "$45",
    },
    {
      id: 5,
      image: "/dd1.png",
      title: "Fullstack Web Dev",
      instructor: "Michael Lee",
      status: "Active",
      price: "$99",
    },
  ];

  const columns = [
    {
      header: "Course",
      accessor: (row: Course) => row.image,
      isImage: true,
    },
    {
      header: "Title",
      accessor: "title",
    },
    {
      header: "Instructor",
      accessor: "instructor",
    },
    {
      header: "Status",
      accessor: "status",
      isBadge: true,
    },
    {
      header: "Price",
      accessor: "price",
    },
    {
      header: "Actions",
      accessor: () => null,
      actions: true,
    },
  ];

  const handleView = (row: Course) => {
    console.log("View clicked:", row);
  };

  const handleEdit = (row: Course) => {
    console.log("Edit clicked:", row);
  };

  const handleDelete = (row: Course) => {
    console.log("Delete clicked:", row);
  };

  return (
      <div className="p-4 flex flex-col gap-4">
      <div className="w-full flex justify-end"> 
      <Button
          onClick={() => navigate('/course/add')}
              size="md"
              variant="primary"
              endIcon={<Book className="size-5" />}
            >
             Add Courses
            </Button>
      </div>
      <DataTable 
        data={courses}
        columns={columns}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
};

export default Courses;
