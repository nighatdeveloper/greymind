import React from "react";

export default function EmployeeTable() {
  const employees = [
    {
      id: 1,
      name: "Ali Khan",
      role: "Frontend Developer",
      department: "IT",
      photo: "https://randomuser.me/api/portraits/men/32.jpg", // ✅ link se
    },
    {
      id: 2,
      name: "Sara Ahmed",
      role: "UI/UX Designer",
      department: "Design",
      photo: "https://randomuser.me/api/portraits/women/44.jpg", // ✅ link se
    },
    {
      id: 3,
      name: "Usman Riaz",
      role: "Backend Developer",
      department: "IT",
      photo: "https://randomuser.me/api/portraits/men/76.jpg", // ✅ link se
    },
    {
      id: 4,
      name: "Hira Fatima",
      role: "Project Manager",
      department: "Management",
      photo: "https://randomuser.me/api/portraits/women/65.jpg", // ✅ link se
    },
  ];

  return (
    <div className="bg-white shadow-lg rounded-lg p-6">
      <h1 className="text-2xl font-bold mb-4">Employee Table</h1>
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-100">
            <th className="border p-2 text-left">#</th>
            <th className="border p-2 text-left">Photo</th>
            <th className="border p-2 text-left">Name</th>
            <th className="border p-2 text-left">Role</th>
            <th className="border p-2 text-left">Department</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id} className="hover:bg-gray-50">
              <td className="border p-2">{emp.id}</td>
              <td className="border p-2">
                <img
                  src={emp.photo}
                  alt={emp.name}
                  className="h-10 w-10 rounded-full"
                />
              </td>
              <td className="border p-2">{emp.name}</td>
              <td className="border p-2">{emp.role}</td>
              <td className="border p-2">{emp.department}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
