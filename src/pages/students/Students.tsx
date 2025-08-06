import React from "react";
import DataTable from "../../components/tables/BasicTables/BasicTableOne";

interface Student {
  id: number;
  image: string;
  name: string;
  email: string;
  enrolled: string;
  cases: number;
}

const students: Student[] = [
  {
    id: 1,
    image: "/dd1.png",
    name: "Ava Thompson",
    email: "ava.thompson@example.com",
    enrolled: "Active",
    cases: 3,
  },
  {
    id: 2,
    image: "/dd1.png",
    name: "Liam Carter",
    email: "liam.carter@example.com",
    enrolled: "Pending",
    cases: 1,
  },
  {
    id: 3,
    image: "/dd1.png",
    name: "Sophia Martinez",
    email: "sophia.martinez@example.com",
    enrolled: "Dropped",
    cases: 0,
  },
  {
    id: 4,
    image: "/dd1.png",
    name: "Noah Patel",
    email: "noah.patel@example.com",
    enrolled: "Active",
    cases: 2,
  },
  {
    id: 5,
    image: "/dd1.png",
    name: "Isabella Kim",
    email: "isabella.kim@example.com",
    enrolled: "Active",
    cases: 4,
  },
];

const columns = [
  {
    header: "Student",
    accessor: (row: Student) => row.image,
    isImage: true,
  },
  {
    header: "Name",
    accessor: "name",
  },
  {
    header: "Email",
    accessor: "email",
  },
  {
    header: "Enrollment",
    accessor: "enrolled",
    isBadge: true,
  },
  {
    header: "Cases",
    accessor: "cases",
  },
  {
    header: "Actions",
    accessor: () => null,
    actions: true,
  },
];

const handleView = (row: Student) => {
  console.log("View clicked:", row);
  // Open modal, navigate, or show toast...
};

const handleEdit = (row: Student) => {
  console.log("Edit clicked:", row);
  // Show edit form or navigate to edit page...
};

const handleDelete = (row: Student) => {
  console.log("Delete clicked:", row);
  // Confirm and delete...
};

const Students = () => {
  return (
    <div className="p-4">
      <DataTable 
      data={students} 
      columns={columns}
      onView={handleView}
      onEdit={handleEdit}
      onDelete={handleDelete} 
      />
    </div>
  );
};

export default Students;
