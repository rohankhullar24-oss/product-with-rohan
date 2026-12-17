import { redirect } from "next/navigation";

// Signing up now means joining the waitlist on the course page.
export default function CourseSignup() {
  redirect("/course#waitlist");
}
