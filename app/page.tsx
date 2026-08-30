// app/page.tsx
import React from "react";
import PromptLibrary from "../components/PromptLibrary";

export default function Home() {
  return (
    <section className="pb-12">
      <PromptLibrary />
    </section>
  );
}
