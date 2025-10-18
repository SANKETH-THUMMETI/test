import { FieldDemo } from "@/components/joke";

import { LoginForm } from "@/components/login-form";
const Joke = () => {
  return (
    <div className="flex gap-4 bg-amber-600">
      <div className="w-1/2 bg-blue-100 p-4">
        <LoginForm />
      </div>
      <div className="w-1/2 bg-green-100 p-4">
        {" "}
        <FieldDemo />
      </div>
    </div>
  );
};

export default Joke;
