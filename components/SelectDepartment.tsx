import axios from 'axios'
import { useEffect, useState } from 'react'
import { set } from 'sanity'

async function getDepartments() {
  try {
    const response = await axios.get(
      'https://0xq2mpeu.api.sanity.io/v2023-06-21/data/query/production?query=*%5B_type+%3D%3D+%27department%27%5D',
    )
    const departments = response.data.result
    const departmentsName = departments.map((department: any) => department.name)
    return departmentsName
  } catch (error: any) {
    console.error('Error fetching departments:', error.message)
    return []
  }
}

export const SelectDepartment = (props: any) => {
  const { onChange, value = '' } = props
  const [departments, setDepartments] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      const fetchedDepartments = await getDepartments()
      setDepartments(fetchedDepartments)
    }

    fetchData()
  }, [])

  const handleSelectChange: React.ChangeEventHandler<HTMLSelectElement> = (event) => {
    const selectedDepartment = event?.target?.value
    onChange(set(selectedDepartment))
  }

  return (
    <div className="relative inline-block text-left">
      <div>
        <span className="rounded-md shadow-sm">
          {' '}
          <p>{value}</p>
          <select
            className="inline-flex w-full justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
            id="options-menu"
            onChange={handleSelectChange}
          >
            <option disabled selected value="">
              Departments
            </option>
            {departments.map((department, index) => (
              <option key={index} value={department}>
                {department}
              </option>
            ))}
          </select>
        </span>
      </div>
    </div>
  )
}
