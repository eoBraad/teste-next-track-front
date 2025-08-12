import type { Route } from "./+types/home";
import Home from "../components/home";

export function meta({}: Route.MetaArgs) {
  return [{ title: "Gerenciador de Tarefas" }];
}

export default function HomePage() {
  return <Home />;
}
