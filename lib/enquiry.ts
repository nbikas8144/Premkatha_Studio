import { events, packages, rupees, studio } from "./studio";

export function todayInIndia() {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Kolkata" }).format(new Date());
}

export function selection(eventId: string | null, packageId: string | null) {
  const selectedPackage = packages.find((p) => p.id === packageId);
  const event = events.find((e) => e.id === eventId);
  return {
    eventId: event?.id ?? (selectedPackage ? "marriage" : ""),
    packageId: selectedPackage?.id ?? "",
  };
}

export function enquiry(data: FormData, today = todayInIndia()) {
  const read = (key: string) => String(data.get(key) || "").trim();
  const name = read("name"),
    phone = read("phone"),
    email = read("email");
  const date = read("date"),
    location = read("location"),
    notes = read("notes");
  const event = events.find((item) => item.id === read("event"));
  const chosen = packages.find((item) => item.id === read("package"));
  const parsed = new Date(date + "T00:00:00Z");
  if (name.length < 2 || !/\p{L}/u.test(name)) throw new Error("Please enter your full name.");
  const digits = phone.replace(/[\s().-]/g, "");
  if (!/^\+?\d{10,15}$/.test(digits) || /^\+?(\d)\1+$/.test(digits))
    throw new Error("Please enter a valid phone number with 10 to 15 digits.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Please enter a valid email address.");
  if (!event || (!chosen && read("package")))
    throw new Error("Please check the event and package selections.");
  if (!Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date || date < today)
    throw new Error("Choose today or a future event date.");
  if (location.length < 2) throw new Error("Please enter your event location.");

  return [
    "Hello " + studio.name + ", I’d like to enquire about availability.",
    "Full name: " + name,
    "Phone: " + phone,
    "Email: " + email,
    "Event: " + event.name,
    "Package: " + (chosen ? chosen.name + " (" + rupees(chosen.price) + ")" : "Undecided"),
    "Date: " + date,
    "Location: " + location,
    "Additional requirements: " + (notes || "None"),
  ].join("\n");
}

export function whatsappLink(number: string, message = "") {
  if (!/^[1-9]\d{7,14}$/.test(number)) return "";
  return "https://wa.me/" + number + (message ? "?text=" + encodeURIComponent(message) : "");
}
