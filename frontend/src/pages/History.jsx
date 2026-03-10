import { useEffect, useState } from "react";
import API from "../api/axios";
import { useLocation } from "react-router-dom";

export default function History() {
  const location = useLocation();
  const email = location.state?.email;
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const res = await API.get(`/auth/history/${email}`);
      setData(res.data);
    };
    fetchHistory();
  }, [email]);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">
         Login History
      </h2>

      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3">Browser</th>
              <th className="p-3">OS</th>
              <th className="p-3">Device</th>
              <th className="p-3">IP</th>
              <th className="p-3">Time</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, i) => (
              <tr key={i} className="text-center border-b hover:bg-gray-50">
                <td className="p-3">{item.browser}</td>
                <td className="p-3">{item.os}</td>
                <td className="p-3">{item.deviceType}</td>
                <td className="p-3">{item.ip}</td>
                <td className="p-3">
                  {new Date(item.loginTime).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}