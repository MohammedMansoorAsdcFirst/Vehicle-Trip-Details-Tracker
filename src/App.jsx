import React, { useState, useRef } from "react";
import html2canvas from "html2canvas-pro";

const App = () => {
  const [showForm, setShowForm] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [formData, setFormData] = useState({
    vehNo: "",
    loginLogout: "",
    date: "",
    location: "",
    rates: "",
  });
  const tableRef = useRef();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddToTable = () => {
    const { vehNo, loginLogout, date, location, rates } = formData;

    if (!vehNo || !loginLogout || !date || !location) {
      alert("Please fill all fields before adding to table.");
      return;
    }

    setTableData([
      ...tableData,
      {
        sno: tableData.length + 1,
        ...formData,
      },
    ]);

    setFormData({
      vehNo: "",
      loginLogout: "",
      date: "",
      location: "",
      rates: "",
    });
  };

  // ✅ Capture and download as image
  const handleDownloadImage = async () => {
    if (!tableRef.current) {
      alert("No table to download!");
      return;
    }

    // Clone the table into a hidden full-width container
    const clonedTable = tableRef.current.cloneNode(true);
    const hiddenContainer = document.createElement("div");
    hiddenContainer.style.position = "fixed";
    hiddenContainer.style.top = "-9999px";
    hiddenContainer.style.left = "0";
    hiddenContainer.style.width = "100%";
    hiddenContainer.style.background = "white";
    hiddenContainer.appendChild(clonedTable);
    document.body.appendChild(hiddenContainer);

    // Capture the cloned table (not the scrollable one)
    const canvas = await html2canvas(hiddenContainer, {
      scale: 2,
      useCORS: true,
      scrollX: 0,
      scrollY: 0,
      windowWidth: clonedTable.scrollWidth,
    });

    // Download image
    const dataUrl = canvas.toDataURL("image/jpeg", 1.0);
    const link = document.createElement("a");
    const date = new Date().toISOString().split("T")[0];
    link.href = dataUrl;
    link.download = `vehicle_log_table_${date}.jpeg`;
    link.click();

    // Clean up the temporary hidden container
    document.body.removeChild(hiddenContainer);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex flex-col items-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Vehicle Log Table
      </h2>

      {!showForm ? (
        <button
          onClick={() => setShowForm(true)}
          className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700 transition"
        >
          Create Table
        </button>
      ) : (
        <>
          {/* Form Section */}
          <div className="w-full max-w-3xl bg-white p-5 rounded-lg shadow-md mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="vehNo"
                placeholder="Vehicle No"
                value={formData.vehNo}
                onChange={handleInputChange}
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              />
              <input
                type="text"
                name="loginLogout"
                placeholder="Login / Logout"
                value={formData.loginLogout}
                onChange={handleInputChange}
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              />
              <input
                type="text"
                name="date"
                placeholder="Date"
                value={formData.date}
                onChange={handleInputChange}
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              />
              <input
                type="text"
                name="location"
                placeholder="Location"
                value={formData.location}
                onChange={handleInputChange}
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none"
              />
              <input
                type="number"
                name="rates"
                placeholder="Rates"
                value={formData.rates}
                onChange={handleInputChange}
                className="border p-2 rounded-md focus:ring-2 focus:ring-blue-400 outline-none md:col-span-2"
              />
            </div>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-5">
              <button
                onClick={handleAddToTable}
                className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 transition w-full sm:w-auto"
              >
                Add to Table
              </button>
              <button
                onClick={handleDownloadImage}
                className="bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition w-full sm:w-auto"
              >
                Download Table Image
              </button>
            </div>
          </div>

          {/* Table Section */}
          {tableData.length > 0 && (
            <div
              ref={tableRef}
              className="w-full max-w-4xl overflow-x-auto mt-6 bg-white rounded-lg shadow-md"
            >
              <table className="w-full border-collapse text-sm sm:text-base">
                <thead className="bg-blue-500 text-white">
                  <tr>
                    <th className="border p-2">S.No</th>
                    <th className="border p-2">Vehicle No</th>
                    <th className="border p-2">Login/Logout</th>
                    <th className="border p-2">Date</th>
                    <th className="border p-2">Location</th>
                    <th className="border p-2">Rates</th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, index) => (
                    <tr
                      key={index}
                      className="odd:bg-gray-50 even:bg-white text-center"
                    >
                      <td className="border p-2">{row.sno}</td>
                      <td className="border p-2">{row.vehNo}</td>
                      <td className="border p-2">{row.loginLogout}</td>
                      <td className="border p-2">{row.date}</td>
                      <td className="border p-2">{row.location}</td>
                      <td className="border p-2">{row.rates}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default App;