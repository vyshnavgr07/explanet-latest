import React from "react";

import { FlaskConical, Clock, CalendarCheck, Beaker } from "lucide-react";

import DataTable from "../../../components/tables/BasicTables/BasicTableOne";
import StatCard from "../../../components/landing/ StatCard";
import Button from "../../../components/ui/button/Button";
import { useNavigate } from "react-router";

const statsData = [
  {
    icon: FlaskConical,
    count: 1200,
    label: "Active Labs",
    bg: "bg-green-100",
    iconColor: "text-green-500",
  },
  {
    icon: Clock,
    count: 340,
    label: "Pending Labs",
    bg: "bg-yellow-100",
    iconColor: "text-yellow-500",
  },
  {
    icon: CalendarCheck,
    count: "$24K",
    label: "Today's Booking",
    bg: "bg-purple-100",
    iconColor: "text-purple-500",
  },
];

interface Lab {
  id: number;
  image: string;
  name: string;
  status: string;
  price: string;
}

const labs: Lab[] = [
  {
    id: 1,
    image: "/dd1.png",
    name: "Alpha Diagnostics",
    status: "Active",
    price: "$120",
  },
  {
    id: 2,
    image: "/dd1.png",
    name: "Beta Labs",
    status: "Pending",
    price: "$95",
  },
  {
    id: 3,
    image: "/dd1.png",
    name: "Gamma Pathology",
    status: "Inactive",
    price: "$0",
  },
  {
    id: 4,
    image: "/dd1.png",
    name: "Delta Scan Center",
    status: "Active",
    price: "$150",
  },
  {
    id: 5,
    image: "/dd1.png",
    name: "Epsilon Health Lab",
    status: "Active",
    price: "$110",
  },
];

const columns = [
  {
    header: "Image",
    accessor: (row: Lab) => row.image,
    isImage: true,
  },
  {
    header: "Name",
    accessor: "name",
  },
  {
    header: "Status",
    accessor: "status",
  },
  {
    header: "Price",
    accessor: "price",
    isBadge: true,
  },
  {
    header: "Actions",
    accessor: () => null,
    actions: true,
  },
];

const handleView = (row: Lab) => {
  console.log("View clicked:", row);
};

const handleEdit = (row: Lab) => {
  console.log("Edit clicked:", row);
};

const handleDelete = (row: Lab) => {
  console.log("Delete clicked:", row);
};

const LabsList = () => {
  const navigate = useNavigate();
  return (
    <div className="p-4 flex flex-col gap-4">
    <div className="w-full flex justify-end"> 
    <Button
 onClick={() => navigate("/lab/add")}
            size="md"
            variant="primary"
            endIcon={<Beaker className="size-5" />}
          >
           Add Lab
          </Button>
    </div>
      <div className="flex flex-wrap gap-6 justify-evenly">
        {statsData.map((stat, index) => (
          <StatCard
            key={index}
            icon={stat.icon}
            count={stat.count}
            label={stat.label}
            bg={stat.bg}
            iconColor={stat.iconColor}
          />
        ))}
      </div>
      <div className="p-4">
        <DataTable
          data={labs}
          columns={columns}
          onView={handleView}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

export default LabsList;
