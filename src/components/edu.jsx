import Input from "./input";

export default function Education() {
  return (
    <div className=" grid gap-1 grid-cols-2  text-2xl">
      <Input
        className={"col-span-2"}
        type={"text"}
        name={"school"}
        placeholder={"University/School"}
      ></Input>
      <Input
        className={"col-span-2"}
        type={"text"}
        name={"major"}
        placeholder={"Major"}
      ></Input>
      <Input
        type={"number"}
        name={"startYear"}
        min={"1950"}
        max={"2029"}
        placeholder={"Start Year"}
      ></Input>
      <Input
        type={"number"}
        min={"1950"}
        max={"2029"}
        name={"gradYear"}
        placeholder={"Graduation Year"}
      ></Input>
    </div>
  );
}
