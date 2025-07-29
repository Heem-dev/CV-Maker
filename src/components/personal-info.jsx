import Input from "./input";

export default function PersonalInfo() {
  return (
    <div className=" grid gap-1 grid-cols-2  text-2xl">
      <Input
        type={"text"}
        name={"firstName"}
        placeholder={"First Name"}
      ></Input>
      <Input type={"text"} name={"lastName"} placeholder={"Last Name"}></Input>
      <Input type={"text"} name={"email"} placeholder={"Email"}></Input>
      <Input
        type={"text"}
        name={"phoneNum"}
        placeholder={"Phone Number"}
      ></Input>
      <Input
        name={"address"}
        placeholder={"Address"}
        className={"col-span-2"}
      ></Input>
    </div>
  );
}
