import React from 'react'
import Table from '../../../components/tables/Table/Table';
import Button from '../../../components/ui/button/Button';
import { useNavigate } from 'react-router';
import { BoxCubeIcon } from '../../../icons';



const Category = () => {
  const navigate=useNavigate()
  const columns = [
    { header: "Sl No", accessor: "name", isHeader: true },
    { header: "Status", accessor: "color" },
    { header: "actions", accessor: "actions" },
    
  ];

  const data = [
    {
      name: 'Apple MacBook Pro 17"',
      color: "Silver",
      category: "Laptop",
      price: "$2999",
    },
    {
      name: "Microsoft Surface Pro",
      color: "White",
      category: "Laptop PC",
      price: "$1999",
    },
    {
      name: "Magic Mouse 2",
      color: "Black",
      category: "Accessories",
      price: "$99",
    },
    {
      name: "Google Pixel Phone",
      color: "Gray",
      category: "Phone",
      price: "$799",
    },
    {
      name: "Apple Watch 5",
      color: "Red",
      category: "Wearables",
      price: "$999",
    },
  ];
  return (
    <div className="p-4 flex flex-col gap-4">
      <div className="w-full flex justify-end"> 
      <Button
      onClick={()=>navigate('/category/add')}
              size="md"
              variant="primary"
              endIcon={<BoxCubeIcon className="size-5" />}
            >
             Add Category
            </Button>
      </div>
      <Table columns={columns} data={data} />
    </div>
  )
}

export default Category