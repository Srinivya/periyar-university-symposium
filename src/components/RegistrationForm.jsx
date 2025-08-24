import React, { useState } from "react";
import "../styles/RegistrationForm.css";
const eventOptions = [
  "Paper Presentation",
  "Coding Contest",
  "Hackathon",
  "Quiz",
  "Debugging",
  "Group Dance",
  "Poster Presentation",
];

function RegistrationForm() {
  const [form, setForm] = useState({
    FirstName: "",
    LastName: "",
    gender: "",
    dob: "",
    contact: "",
    email: "",
    college: "",
    department: "",
    year: "",
    rollNumber: "",
    events: [],
    teamParticipation: "Individual",
    teamName: "",
    members: [{ name: "", department: "", contact: "" }],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleEventChange = (event) => {
    const { value, checked } = event.target;
    let updatedEvents = [...form.events];
    if (checked) {
      updatedEvents.push(value);
    } else {
      updatedEvents = updatedEvents.filter((e) => e !== value);
    }
    setForm({ ...form, events: updatedEvents });
  };

  const handleMemberChange = (index, e) => {
    const { name, value } = e.target;
    const updatedMembers = [...form.members];
    updatedMembers[index][name] = value;
    setForm({ ...form, members: updatedMembers });
  };

  const addMember = () => {
    setForm({
      ...form,
      members: [...form.members, { name: "", department: "", contact: "" }],
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted Data:", form);
    alert("Registration Submitted!");
  };

  return (
    <div className="form-container">
      <h2 className="form-title">Candidate Registration</h2>
      <form onSubmit={handleSubmit} className="form-body">
        {/* Candidate Details */}
        <label>First Name</label>
        <input
          type="text"
          name="FirstName"
          value={form.FirstName}
          onChange={handleChange}
          required={true}
        />
        <label>Last Name</label>
        <input
          type="text"
          name="LastName"
          value={form.LastName}
          onChange={handleChange}
          required={true}
        />

        <label>Gender</label>
        <select name="gender" value={form.gender} onChange={handleChange}>
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <label>Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={form.dob}
          onChange={handleChange}
        />

        <label>Contact Number</label>
        <input
          type="text"
          name="contact"
          value={form.contact}
          onChange={handleChange}
          required={true}
        />

        <label>Email ID</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          required={true}
        />

        {/* Academic Info */}
        <h3 className="section-title">Academic Information</h3>
        <label>College/University</label>
        <input
          type="text"
          name="college"
          value={form.college}
          onChange={handleChange}
          required={true}
        />

        <label>Department / Branch</label>
        <input
          type="text"
          name="department"
          value={form.department}
          onChange={handleChange}
          required={true}
        />

        <label>Year of Study</label>
        <select name="year" value={form.year} onChange={handleChange}>
          <option value="">Select Year</option>
          <option>I</option>
          <option>II</option>
          <option>III</option>
          <option>IV</option>
        </select>

        <label>Roll/Reg Number</label>
        <input
          type="text"
          name="rollNumber"
          value={form.rollNumber}
          onChange={handleChange}
          required={true}
        />

        {/* Event Preferences */}
        <h3 className="section-title">Event Preferences</h3>
        <div className="event-options">
          {eventOptions.map((event) => (
            <label key={event}>
              <input
                type="checkbox"
                value={event}
                checked={form.events.includes(event)}
                onChange={handleEventChange}
                required={true}
              />
              {event}
            </label>
          ))}
        </div>

        <label>Team Participation</label>
        <select
          name="teamParticipation"
          value={form.teamParticipation}
          onChange={handleChange}
          required={true}
        >
          <option>Individual</option>
          <option>Team</option>
        </select>

        {form.teamParticipation === "Team" && (
          <div className="team-section">
            <label>Team Name</label>
            <input
              type="text"
              name="teamName"
              value={form.teamName}
              onChange={handleChange}
            />

            <h4 className="sub-title">Team Members</h4>
            {form.members.map((member, index) => (
              <div key={index} className="team-member">
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  value={member.name}
                  onChange={(e) => handleMemberChange(index, e)}
                />
                <input
                  type="text"
                  name="department"
                  placeholder="Department"
                  value={member.department}
                  onChange={(e) => handleMemberChange(index, e)}
                />
                <input
                  type="text"
                  name="contact"
                  placeholder="Contact"
                  value={member.contact}
                  onChange={(e) => handleMemberChange(index, e)}
                />
              </div>
            ))}
            <button type="button" onClick={addMember} className="add-btn">
              + Add Member
            </button>
          </div>
        )}

        {/* Submit */}
        <button type="submit" className="submit-btn">
          Submit Registration
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;
