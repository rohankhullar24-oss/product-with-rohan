import { redirect } from "next/navigation";

// Signing up now means buying on the course page.
export default function CourseSignup() {
  redirect("/course#buy");
}
