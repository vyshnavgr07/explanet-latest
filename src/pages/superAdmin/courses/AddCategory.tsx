import React, { useState } from 'react'
import Input from '../../../components/form/input/InputField'
import Select from '../../../components/form/Select'
import DropzoneComponent from '../../../components/form/form-elements/DropZone'
import Button from '../../../components/ui/button/Button'


const AddCategory = () => {
  const [formData, setFormData] = useState({
    title: '',
    parent: '',
    department: '',
    icon: '',
    status: '',
    mediaFile: null,
  })

  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleFileSelect = (file) => {
    setFormData((prev) => ({ ...prev, mediaFile: file }))
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.title.trim()) newErrors.title = 'Category title is required.'
    if (!formData.department) newErrors.department = 'Department is required.'
    if (!formData.status) newErrors.status = 'Status is required.'
    // if (!formData.mediaFile) newErrors.mediaFile = 'Course preview image is required.'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // const validationErrors = validate()
    // if (Object.keys(validationErrors).length > 0) {
    //   setErrors(validationErrors)
    //   return
    // }
    // setErrors({})
    console.log('Form Submitted:', formData)
    // Submit logic here (API call, etc.)
  }

  const departmentOptions = [
    { value: 'Civil', label: 'Civil' },
    { value: 'Electronics', label: 'Electronics' },
    { value: 'Mechanical', label: 'Mechanical' },
    { value: 'It', label: 'IT' },
  ]

  const statusOptions = [
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' },
  ]

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4  pt-10">
      <Input
        label="Category title*"
        name="title"
        value={formData.title}
        onChange={handleChange}
        error={errors.title}
      />



      <Select
        label="Department"
        name="department"
        value={formData.department}
        onChange={handleChange}
        error={errors.department}
        options={departmentOptions}
      />

      <Input
        label="Icon picker"
        name="icon"
        value={formData.icon}
        onChange={handleChange}
      />

<Select
        label="Status"
        name="status"
        value={formData.status}
        onChange={handleChange}
        error={errors.status}
        options={statusOptions}
      />

      <div className="col-span-1 md:col-span-2">
        <label className="block mb-2 font-medium text-gray-800 dark:text-gray-200">
        Category thumbnail
        </label>
        <DropzoneComponent onFileSelect={handleFileSelect} />

      </div>


      <div className="md:col-span-2">
        <Button
          type="submit"
          className="mt-2 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Submit
        </Button>
      </div>
    </form>
  )
}

export default AddCategory
