// import { useState } from "react";
// import { QRCodeCanvas } from "qrcode.react"; // ✅ correct for v2+
// import axios from "axios";

// const TeacherDashboard = () => {
//   const [subject, setSubject] = useState("");
//   const [qrToken, setQrToken] = useState("");
//   const [attendance, setAttendance] = useState([]);
//   const token = localStorage.getItem("token"); // JWT from login

//   // Generate QR for class session
//   const generateQR = async () => {
//     if (!subject) return alert("Enter a subject name");
//     try {
//       const res = await axios.post(
//         "http://localhost:4000/api/class/create",
//         { subject }, // backend will use JWT to get teacherId
//         { headers: { Authorization: token } }
//       );

//       setQrToken(res.data.class.qrToken);
//       setAttendance([]); // clear previous attendance
//     } catch (err) {
//       console.error(err);
//       alert("Failed to generate QR");
//     }
//   };

//   // Fetch attendance for current QR session
//   const fetchAttendance = async () => {
//     if (!qrToken) return alert("Generate a QR first");
//     try {
//       const res = await axios.get(
//         `http://localhost:4000/api/class/${qrToken}/attendance`,
//         { headers: { Authorization: token } }
//       );
//       setAttendance(res.data);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch attendance");
//     }
//   };

//   return (
//     <div className="p-10">
//       <h1 className="text-2xl font-bold mb-4">Teacher Dashboard</h1>

//       <div className="mb-4 flex items-center gap-2">
//         <input
//           type="text"
//           placeholder="Enter Subject"
//           value={subject}
//           onChange={(e) => setSubject(e.target.value)}
//           className="p-2 border rounded-md"
//         />
//         <button
//           onClick={generateQR}
//           className="bg-sky-500 text-white p-2 rounded-md hover:bg-sky-600"
//         >
//           Generate QR
//         </button>
//       </div>

//       {qrToken && (
//         <div className="mb-4 flex flex-col items-center">
//           <h2 className="font-bold mb-2">QR Code for Attendance</h2>
//           <QRCodeCanvas value={qrToken} size={200} />
//           <p className="mt-2 text-sm text-gray-600">Token: {qrToken}</p>
//           <button
//             onClick={fetchAttendance}
//             className="bg-green-500 text-white p-2 rounded-md hover:bg-green-600 mt-2"
//           >
//             View Attendance
//           </button>
//         </div>
//       )}

//       {attendance.length > 0 && (
//         <table className="table-auto border-collapse border border-gray-300 mt-4">
//           <thead>
//             <tr>
//               <th className="border p-2">Student Name</th>
//               <th className="border p-2">Email</th>
//               <th className="border p-2">Timestamp</th>
//             </tr>
//           </thead>
//           <tbody>
//             {attendance.map((record, idx) => (
//               <tr key={idx}>
//                 <td className="border p-2">{record.studentId.name}</td>
//                 <td className="border p-2">{record.studentId.email}</td>
//                 <td className="border p-2">
//                   {new Date(record.timestamp).toLocaleString()}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// };

// export default TeacherDashboard;


import { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import axios from "axios";

const TeacherDashboard = () => {
  const token = localStorage.getItem("token");
  const [subject, setSubject] = useState("");
  const [qrToken, setQrToken] = useState("");
  const [attendance, setAttendance] = useState([]);
  const [pastClasses, setPastClasses] = useState([]);

  // Fetch past classes on load
  useEffect(() => {
    const fetchPastClasses = async () => {
      try {
        const res = await axios.get(
          "http://localhost:4000/api/class/mypast",
          {
            headers: { Authorization: {token} },
          }
        );
        setPastClasses(res.data); // [{subject, qrToken, createdAt, attendanceCount}]
      } catch (err) {
        console.error(err);
        alert("Failed to fetch past classes");
      }
    };

    fetchPastClasses();
  }, [token]);

  // Generate new QR
  const generateQR = async () => {
    if (!subject) return alert("Enter a subject name");
    try {
      const res = await axios.post(
        "http://localhost:4000/api/class/create",
        { subject },
        { headers: { Authorization: token } }
      );
      setQrToken(res.data.class.qrToken);
      setAttendance([]);
      // Refresh past classes
      setPastClasses((prev) => [res.data.class, ...prev]);
    } catch (err) {
      console.error(err);
      alert("Failed to generate QR");
    }
  };

  // Fetch attendance for current QR
  const fetchAttendance = async () => {
    if (!qrToken) return alert("Generate a QR first");
    try {
      const res = await axios.get(
        `http://localhost:4000/api/class/${qrToken}/attendance`,
        { headers: { Authorization: token } }
      );
      setAttendance(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch attendance");
    }
  };

  return (
    <div className="p-10">
      <h1 className="text-2xl font-bold mb-6">Teacher Dashboard</h1>

      {/* Generate QR */}
      <div className="mb-6 flex items-center gap-2">
        <input
          type="text"
          placeholder="Enter Subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="p-2 border rounded-md"
        />
        <button
          onClick={generateQR}
          className="bg-sky-500 text-white p-2 rounded-md hover:bg-sky-600"
        >
          Generate QR
        </button>
      </div>

      {/* Current QR */}
      {qrToken && (
        <div className="mb-6 flex flex-col items-center">
          <h2 className="font-bold mb-2">Current QR Code</h2>
          <QRCodeCanvas value={qrToken} size={200} />
          <p className="mt-2 text-sm text-gray-600">Token: {qrToken}</p>
          <button
            onClick={fetchAttendance}
            className="bg-green-500 text-white p-2 rounded-md hover:bg-green-600 mt-2"
          >
            View Attendance
          </button>

          {/* Current Attendance */}
          {attendance.length > 0 && (
            <table className="table-auto border-collapse border border-gray-300 mt-4">
              <thead>
                <tr>
                  <th className="border p-2">Student Name</th>
                  <th className="border p-2">Email</th>
                  <th className="border p-2">Timestamp</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((record, idx) => (
                  <tr key={idx}>
                    <td className="border p-2">{record.studentId.name}</td>
                    <td className="border p-2">{record.studentId.email}</td>
                    <td className="border p-2">
                      {new Date(record.timestamp).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {/* Past Attendance */}
      {pastClasses.length > 0 && (
        <div className="mt-10">
          <h2 className="text-xl font-bold mb-2">Past Classes</h2>
          <table className="table-auto border-collapse border border-gray-300 w-full">
            <thead>
              <tr>
                <th className="border p-2">Subject</th>
                <th className="border p-2">Date</th>
                <th className="border p-2">QR Token</th>
                <th className="border p-2">Attendance Count</th>
              </tr>
            </thead>
            <tbody>
              {pastClasses.map((cls, idx) => (
                <tr key={idx}>
                  <td className="border p-2">{cls.subject}</td>
                  <td className="border p-2">
                    {new Date(cls.createdAt).toLocaleString()}
                  </td>
                  <td className="border p-2">{cls.qrToken}</td>
                  <td className="border p-2">{cls.attendanceCount || 0}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TeacherDashboard;