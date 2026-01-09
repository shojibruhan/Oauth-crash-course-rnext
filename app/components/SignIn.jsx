import Link from "next/link";

const SignIn = () => {
  return (
    <Link href="/api/auth/signin" className="text-blue-500 text-xl">
      Sign In
    </Link>
  );
};

export default SignIn;
