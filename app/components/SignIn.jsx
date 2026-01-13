import Image from "next/image";
import { doSignInGitHub, doSignInGoogle } from "../action";

const SignIn = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <form
        action={doSignInGoogle}
        className="flex bg-orange-500 w-96  rounded-md justify-center items-center"
      >
        <Image src="/google.png" alt="google" height={32} width={32} />
        <button
          type="submit"
          className="text-blue-100 text-xl p-1 rounded-md m-1"
        >
          Sign In With Google
        </button>
      </form>
      <form
        action={doSignInGitHub}
        className="flex mt-5 bg-orange-500 w-96  rounded-md justify-center items-center"
      >
        <Image src="/github.png" alt="github" height={32} width={32} />
        <button
          type="submit"
          className="text-blue-100 text-xl p-1 rounded-md m-1"
        >
          Sign In With GitHub
        </button>
      </form>
    </div>
  );
};

export default SignIn;
