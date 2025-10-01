import React, { useState } from "react";

const Signup = () => {
  const [form, setForm] = useState({
    org: "",
    email: "",
    password: "",
    confirmPassword: "",
    country: "Australia",
    agree: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ✅ Validation
    if (!form.org || !form.email || !form.password || !form.confirmPassword) {
      alert("Please fill all required fields!");
      return;
    }

    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!form.agree) {
      alert("You must agree to the terms and privacy policy!");
      return;
    }

    // ✅ Data to send (password confirm nahi bhejna)
    const newUser = {
      org: form.org,
      email: form.email,
      password: form.password,
      country: form.country,
    };

    try {
      const res = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newUser),
      });

      if (res.ok) {
        alert("✅ Signup successful!");
        setForm({
          org: "",
          email: "",
          password: "",
          confirmPassword: "",
          country: "Australia",
          agree: false,
        });
      } else {
        alert("❌ Failed to signup. Try again!");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server not running. Please run: npm run api");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Left - Image Section */}
      <div className="w-1/2 hidden md:flex items-center justify-center bg-gray-100">
        <img
          src="https://greymind.ai/assets/auth-background-fvvisWpv.png"
          alt="Signup Visual"
          className="object-cover w-full h-full"
        />
      </div>

      {/* Right - Form Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded shadow-md w-full max-w-md"
        >
          <div className="flex justify-center mb-6">
            <img
              src="https://greymind.ai/assets/reeboot-logo1-UoYcIysY.png"
              alt="Reeboot Logo"
              className="w-32 h-auto"
            />
          </div>

          <h2 className="text-2xl font-semibold mb-6 text-center">
            Sign up for new account
          </h2>

          <input
            type="text"
            name="org"
            placeholder="Enter the organisation name"
            value={form.org}
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded"
          />
          <input
            type="email"
            name="email"
            placeholder="Your email"
            value={form.email}
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded"
          />
          <input
            type="password"
            name="password"
            placeholder="Please add your password"
            value={form.password}
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded"
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Please confirm your password"
            value={form.confirmPassword}
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded"
          />

          <select
            name="country"
            value={form.country}
            onChange={handleChange}
            className="w-full mb-4 p-3 border rounded"
          >
            <option>Australia</option>
            <option>USA</option>
            <option>UK</option>
            <option>Canada</option>
            <option>Pakistan</option>
            <option>India</option>
            <option>Germany</option>
            <option>France</option>
            <option>Italy</option>
            <option>Spain</option>
            <option>Brazil</option>
            <option>Mexico</option>
            <option>Japan</option>
            <option>China</option>
            <option>South Korea</option>
            <option>South Africa</option>
            <option>New Zealand</option>
            <option>Netherlands</option>
            <option>Sweden</option>
            <option>Norway</option>
          </select>

          <div className="mb-4 flex items-center">
            <input
              type="checkbox"
              name="agree"
              checked={form.agree}
              onChange={handleChange}
              className="mr-2"
            />
            <label>
              By signing up, you agree to our{" "}
              <a href="#" className="text-teal-600 underline">
                terms of service
              </a>{" "}
              and{" "}
              <a href="#" className="text-teal-600 underline">
                privacy policy
              </a>
            </label>
          </div>

          <button
            type="submit"
            className="w-full bg-teal-600 text-white p-3 rounded hover:bg-teal-700"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
