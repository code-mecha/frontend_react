import type { Route } from "./+types/home";
import { Welcome } from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Template with React" },
    { name: "description", content: "Welcome to the Template with React!" },
  ];
}

export default function Home() {
  return <Welcome />;
}
