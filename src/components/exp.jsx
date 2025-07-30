import Input from "./input";

export default function Experience() {
  return (
    <div className=" grid gap-1 grid-cols-2  text-2xl">
      <Input
        className={"col-span-2"}
        type={"text"}
        name={"position"}
        placeholder={"Position"}
      ></Input>
      <Input
        className={"col-span-2"}
        type={"text"}
        name={"company"}
        placeholder={"Company"}
      ></Input>
      <textarea
        className={
          "h-[120px] col-span-2 bg-lighter border-2 border-darker rounded-[16px] p-2"
        }
        type={"text"}
        name={"description"}
        placeholder={"Description"}
      ></textarea>
      <Input
        type={"number"}
        name={"startDate"}
        min={"1950"}
        max={"2029"}
        placeholder={"Start Date"}
      ></Input>
      <Input
        type={"number"}
        min={"1950"}
        max={"2029"}
        name={"endDate"}
        placeholder={"End Date"}
      ></Input>
    </div>
  );
}
