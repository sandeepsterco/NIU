"use client"
import { useState } from "react";
import CustomSelect from "../../filterBar/CustomSelect";

const courses = [
  { label: "One", value: "1" },
  { label: "Two", value: "2" },
  { label: "Three", value: "3" },
];

export default function ContactusForm() {
    const [course, setCourse] = useState("");

  return (
    <form>
      <div className="contact_forms">
        <input type="text" className="form-control" placeholder="Name" />
      </div>
      <div className="contact_forms">
        <input
          type="email"
          className="form-control"
          placeholder="Email Address"
        />
      </div>
      <div className="contact_forms">
        <input
          type="number"
          className="form-control"
          placeholder="Telephone Number"
        />
      </div>
      <div className="contact_forms">
        <div className="form_group contact_dropdown">
          <CustomSelect
            placeholder="Course Interested in"
            options={courses}
            value={course}
            onChange={setCourse}
            />
            <input type="hidden" name="course" value={course} />
        </div>
      </div>
      <div className="contact_forms">
        <textarea
          className="form-control"
          rows={3}
          placeholder="How can we help?"
        ></textarea>
      </div>
      <div className="contact_forms">
        <a href="#" className="cus-btn">
          Submit
        </a>
      </div>
    </form>
  );
}
