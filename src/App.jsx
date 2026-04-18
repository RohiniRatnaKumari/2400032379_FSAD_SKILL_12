import React, { useState } from "react";
import StudentList from "./components/StudentList";
import AddStudent from "./components/AddStudent";

function App() {
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [refreshFlag, setRefreshFlag] = useState(false);

  const refresh = () => {
    setRefreshFlag(!refreshFlag);
  };

  return (
    <div>
      <h1>Student Management System</h1>

      <AddStudent
        selectedStudent={selectedStudent}
        refresh={refresh}
      />

      <StudentList
        key={refreshFlag}
        onEdit={setSelectedStudent}
      />
    </div>
  );
}

export default App;