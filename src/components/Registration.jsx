import React, { useState } from "react";

export default function Registration() {
  const [name, setName] = useState("");
  const [voterId, setVoterId] = useState("");
  const [photo, setPhoto] = useState(null);
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [voters, setVoters] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const uniqueId = `VOTER-${Math.floor(1000 + Math.random() * 9000)}`;
    const voter = { name, voterId, uniqueId, photo, age, gender, address, contact };
    setVoters([...voters, voter]);

    // Clear inputs
    setName("");
    setVoterId("");
    setPhoto(null);
    setAge("");
    setGender("");
    setAddress("");
    setContact("");
  };

  const handlePhotoChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(URL.createObjectURL(e.target.files[0]));
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded shadow mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Voter Registration</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-gray-700">Name:</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-700">Voter ID:</label>
            <input
              type="text"
              value={voterId}
              onChange={(e) => setVoterId(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </div>
        </div>

        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-gray-700">Age:</label>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
              required
            />
          </div>
          <div className="flex-1">
            <label className="block text-gray-700">Gender:</label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2"
              required
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-gray-700">Address:</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700">Contact:</label>
          <input
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2"
            required
          />
        </div>

        <div>
          <label className="block text-gray-700">Photo:</label>
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Register & Print
        </button>
      </form>

      {/* Voter Cards */}
      {voters.length > 0 && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {voters.map((voter, index) => (
            <div key={index} className="p-4 border rounded shadow bg-gray-50">
              <h3 className="text-xl font-bold mb-2 text-center">Voter Card</h3>
              {voter.photo && (
                <img
                  src={voter.photo}
                  alt="Voter"
                  className="w-24 h-24 mx-auto rounded-full mb-3"
                />
              )}
              <div className="space-y-1">
                <p><strong>Name:</strong> {voter.name}</p>
                <p><strong>Voter ID:</strong> {voter.voterId}</p>
                <p><strong>Unique ID:</strong> {voter.uniqueId}</p>
                <p><strong>Age:</strong> {voter.age}</p>
                <p><strong>Gender:</strong> {voter.gender}</p>
                <p><strong>Address:</strong> {voter.address}</p>
                <p><strong>Contact:</strong> {voter.contact}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
