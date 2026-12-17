import React, { useEffect, useState } from "react";

function Login() {
  const [flag, setFlag] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  function handleInput(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
  function handleSubmit(e) {
    e.preventDefault();
    console.log(formData);
  }
  function handleClick(e) {
    setFlag(!flag);
  }
  useEffect(() => {
    console.log(flag ? "Login Mode" : "Register Mode");
  }, [flag]);
  return (
    <div className="flex  justify-center items-center mt-20 mb-10">
      <div className="flex flex-col gap-15 w-80 h-100 rounded-2xl  text-center items-center shadow-2xl ">
        {flag ? (
          <p className="text-2xl font-medium text-emerald-700 pt-5 pr-5 ">
            Login
          </p>
        ) : (
          <p className="text-2xl font-medium text-emerald-700 pt-5 pr-5">
            Register
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {flag ? (
            ""
          ) : (
            <input
              name="name"
              onChange={handleInput}
              className="w-70 h-10 border rounded-lg px-5 ml-1 "
              type="text"
              placeholder="User Name"
            />
          )}

          <input
            name="email"
            onChange={handleInput}
            className="w-70 ml-1 h-10 border rounded-lg px-5 "
            type="email"
            placeholder="your@example.com"
          />
          <input
            name="password"
            onChange={handleInput}
            className="w-70 ml-1 h-10 border rounded-lg px-5 "
            type="password"
            placeholder="Your Password"
          />
          <button
            type="submit"
            className="w-70 ml-1 h-10 bg-emerald-500 rounded-2xl text-white hover:bg-emerald-700 cursor-pointer"
          >
            {flag ? "Login" : "Register"}
          </button>
          {flag ? (
            <p
              onClick={handleClick}
              className="text-blue-600 text-sm cursor-pointer underline"
            >
              Create new Account
            </p>
          ) : (
            <p
              onClick={handleClick}
              className="text-blue-600 text-sm cursor-pointer underline"
            >
              Already have an Account
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export default Login;
