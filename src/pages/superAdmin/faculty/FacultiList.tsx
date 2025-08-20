import React from "react";
import DataTable from "../../../components/tables/BasicTables/BasicTableOne";
import { useNavigate } from "react-router";
import Button from "../../../components/ui/button/Button";
import { GiTeacher } from "react-icons/gi";
interface Faculti{
  id: number;
  image: string;
  name: string;
  email: string;
  enrolled: string;
  cases: number;
}

const students: Faculti[] = [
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
    accessor: (row:Faculti) => row.image,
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


const FacultiList = () => {
  const navigate=useNavigate()
  const handleView = (row: Faculti) => {
    console.log("View clicked:", row);
    navigate(`/faculty/${row.id}`)
  };
  
  const handleEdit = (row: Faculti) => {
    console.log("Edit clicked:", row);
    // Show edit form or navigate to edit page...
  };
  
  const handleDelete = (row: Faculti) => {
    console.log("Delete clicked:", row);
    // Confirm and delete...
  };


  return (
    <div className="p-4 flex flex-col gap-4">
      <div className="w-full flex justify-end"> 
      <Button
      onClick={()=>navigate('/faculty/add')}
              size="md"
              variant="primary"
              endIcon={<GiTeacher className="size-5" />}
            >
             Add Faculties
            </Button>
      </div>
  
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

export default FacultiList
;
