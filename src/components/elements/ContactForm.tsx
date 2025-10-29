"use client";

import { useState } from "react";

export default function ContactForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  return (

  <form onSubmit={handleSubmit}>
    <div className="grid grid-cols-1 lg:grid-cols-12 sm:gap-[30px]">
        <div className="sm:col-span-6">
            <div className="form-group mb-[25px]">
                <label className="relative block mb-[15px]">Full Name</label>
                <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                className="!border-[#D1D7DD] focus:!border-yellow-500"
                />
            </div>
            <div className="form-group mb-[25px]">
                <label className="relative block mb-[15px]">Email</label>
                <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                className="!border-[#D1D7DD] focus:!border-yellow-500"
                />
            </div>
            <div className="form-group mb-[25px] sm:mb-0">
                <label className="relative block mb-[15px]">Subject</label>
                <input type="text" name="subject" required className="!border-[#D1D7DD] focus:!border-yellow-500" />
            </div>
        </div>
        <div className="sm:col-span-6">
            <div className="form-group mb-8">
                <label className="relative block mb-[15px]">Message</label>
                <textarea
                name="message"
                required
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className="!border-[#D1D7DD] focus:!border-yellow-500 !h-[335px] resize-none"
                />
            </div>
            <div className="form-group mb-0 md:text-right">
                <button type="submit" className="theme-btn duration-500" name="submit-form">Send Message</button>
            </div>
        </div>
    </div>
    {status === "loading" && <p>Sending...</p>}
      {status === "success" && <p>Message sent successfully ✅</p>}
      {status === "error" && <p>Something went wrong ❌</p>}
</form>
  );
}
