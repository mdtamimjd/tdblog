import LoginForm from "@/components/LoginForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "TdBlog admin login page",
  description: "td blog admin login page",
};

export default function page() {
  return (
    <div>
      <LoginForm/>
    </div>
  )
}
