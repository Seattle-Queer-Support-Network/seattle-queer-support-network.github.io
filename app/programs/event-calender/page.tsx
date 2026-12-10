import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "View the Seattle Queer Support Network Event Calendar",
  description: "",
};

export default function Page() {
  return (
    <>
      <h1 className="text-5xl text-center font-bold">Event Calendar</h1>

      <hr className="border border-custom lg:m-5 w-full" />
      <p>
        This is a a place holder for the event calendar. Will add one once we
        have a system to add input.
      </p>
      <img
        alt="alt text goes here"
        title="alt text goes here"
        src={"/images/calander-temp.jpg"}
        className="   "
      />
    </>
  );
}
