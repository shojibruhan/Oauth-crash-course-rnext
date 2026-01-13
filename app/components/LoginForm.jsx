"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { login } from "../action";

const LoginForm = () => {
  const router = useRouter();
  const [error, setError] = useState("");
  const onSubmit = async (event) => {
    try {
      event.preventDefault();
      const formData = new FormData(event.currentTarget);
      const response = await login(formData);
      if (response.error) {
        console.error(response.error);
        setError(response.error.message);
      } else {
        router.push("/welcome");
      }
    } catch (err) {
      console.error(err);
      setError("Invalid username or password!!!");
    }
  };

  return (
    <>
      <form
        onSubmit={onSubmit}
        className="login-form flex flex-col justify-center items-center h-screen"
      >
        <div>{error && <p className="text-rose-500">{error}</p>}</div>
        <div className="flex flex-col justify-start font-semibold">
          <label htmlFor="email">Email Address: </label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="abc@gmail.com"
            className="border-2 py-2 px-1 w-96 border-black rounded-md"
          />
        </div>
        <div className="flex flex-col justify-start font-semibold">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            name="password"
            id="password"
            placeholder="******"
            className="border-2 py-2 px-1 w-96 border-black rounded-md"
          />
        </div>
        <button
          type="submit"
          className="bg-blue-500 text-white shadow-gray-800 shadow-md rounded-md mt-4 w-20 h-9 hover:bg-blue-900 hover:mt-3"
        >
          Log In
        </button>
      </form>
    </>
  );
};

export default LoginForm;
