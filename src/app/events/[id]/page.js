"use client";

import { useParams } from "next/navigation";
import { events } from "../../../data/Event";
import EventDetails from "../../../events/EventDetails";
import Navbar from "../../../component/Navbar";
import Footer from "../../../component/Footer";

export default function EventPage() {
  const { id } = useParams();
  const event = events.find(e => e.id === parseInt(id));

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-900">Event Not Found</h1>
      </div>
    );
  }

  return (
    <>
      <Navbar />
      <main className="pt-20">
        <EventDetails event={event} />
      </main>
      <Footer />
    </>
  );
}
