import type { Metadata } from "next";
import { ui } from "@/content/ui";
import { CardapioList } from "./CardapioList";

export const metadata: Metadata = {
  title: ui.menu.title,
  description: ui.menu.intro,
};

export default function CardapioPage() {
  return <CardapioList />;
}
