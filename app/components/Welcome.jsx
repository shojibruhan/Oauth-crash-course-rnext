import { auth } from "@/auth";

const Welcome = async () => {
  const { session } = await auth();
  console.log("session: ", session);
  return (
    <div>
      <h1>Welcome from your Credenttials</h1>
      <p>{session?.user?.name}</p>
    </div>
  );
};

export default Welcome;
