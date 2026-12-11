import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "View the Seattle Queer Support Network Event Calendar",
  description: "",
};

export default function Page() {
  return (
    <>
      <h1 className="text-5xl text-center font-bold">Event Calendar</h1>
      <div className="mb-8">
        <iframe
          id="calander"
          src="https://calendar.google.com/calendar/embed?height=800&wkst=2&ctz=America%2FLos_Angeles&showPrint=0&title=SQSN%20Calendar&src=MjkwZTI2NDBlY2YzMmU5YzU1OWI1MGY5MGZlNzVkYTAxMmRjODZlYmQ0N2Y0N2FhMmNjNjNjYTA1ZjgxNWU1NUBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&src=ZTU4ZWMzNzFmNmZhMGM4ZjJlZmE3MzBhN2UzZmJmZDFjMjk1YzJkOTVkYTdiZTFhMDM5Mjg1MmIyYjE4MWVjM0Bncm91cC5jYWxlbmRhci5nb29nbGUuY29t&src=NjAyYTNhMTM3NTgyMDk3NjJjOGI3ZDI5N2VhYThjZmU3MzljOTY3ZDAzNDAzZmMxYmY0YTg4MDEzYjhjZGU1YUBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&color=%239e69af&color=%238e24aa&color=%23039be5"
        ></iframe>
      </div>
    </>
  );
}
