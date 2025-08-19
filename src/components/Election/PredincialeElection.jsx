import React, { useState } from "react";

const PredincialeElection = () => {
  const [form, setForm] = useState({
    name: "",
    age: "",
    state: "",
  });

  const [registered, setRegistered] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.age && form.state) {
      setRegistered(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center p-6">
      {/* Title */}
      <h1 className="text-4xl font-extrabold text-blue-800 mb-8 text-center drop-shadow">
        🗳️ Upcoming Presidential Election - Registration Open
      </h1>

      {/* Info Card */}
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-3xl border border-blue-200 mb-10">
        <h2 className="text-2xl font-bold text-blue-700 text-center mb-4">
          Election 2027 (Tentative)
        </h2>
        <p className="text-gray-700 text-center">
          The next Presidential Election of India is scheduled for{" "}
          <span className="font-semibold">July 2027</span>. Citizens and MPs
          eligible to participate can now register their details in advance.
        </p>
        <p className="mt-3 text-center text-gray-600">
          📌 Location: New Delhi, Parliament House <br />
          🪑 Electoral College: MPs & MLAs <br />
          🕒 Registration Deadline: March 2027
        </p>
      </div>

      {/* Registration Form */}
      {!registered ? (
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-lg border border-gray-200"
        >
          <h3 className="text-xl font-bold text-gray-800 mb-4 text-center">
            Candidate / MP Registration Form
          </h3>

          <div className="space-y-4">
            <input
              type="text"
              name="name"
              placeholder="Enter Full Name"
              value={form.name}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="number"
              name="age"
              placeholder="Enter Age"
              value={form.age}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              name="state"
              placeholder="Enter Your State"
              value={form.state}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="mt-6 w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2 rounded-lg shadow-md transition"
          >
            Register →
          </button>
        </form>
      ) : (
        <div className="bg-green-100 border border-green-300 text-green-800 p-6 rounded-2xl text-center shadow-lg max-w-lg">
          <h3 className="text-2xl font-bold mb-2">✅ Registration Successful</h3>
          <p>
            Thank you <span className="font-semibold">{form.name}</span> from{" "}
            <span className="font-semibold">{form.state}</span>. <br />
            Your details have been recorded for the{" "}
            <span className="font-semibold">2027 Presidential Election</span>.
          </p>
        </div>
      )}
    </div>
  );
};

export default PredincialeElection;
