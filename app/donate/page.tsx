import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Donate to Seattle Queer Support Network",
  description: "",
};

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "givebutter-widget": any;
    }
  }
}
export default function Page() {
  return (
    <>
      <div className={"flex flex-col items-center"}>
        <div className="flex flex-row items-center">
          <div className={"flex flex-col items-center max-w-5/10 "}>
            <h1 className="text-5xl text-center font-bold">Donate</h1>

            <p className="py-4 text-center ">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem
              ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
              tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <img
              alt="alt text goes here"
              title="alt text goes here"
              src={"/images/couple2.jpg"}
              className="lg:max-w-sm md:max-w-sm object-contain md:object-cover m-3  "
            />
          </div>

          <givebutter-widget id="gMYAov" className="p-10"></givebutter-widget>
        </div>
      </div>
    </>
  );
}
