import { redirect } from "next/navigation";

// There are no accounts yet: week 1 is open to everyone.
export default function CourseDashboard() {
  redirect("/course/week/1");
}
