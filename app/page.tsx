"use client";

import { Hero } from "./components/Hero";
import { FeedbackForm } from "./components/FeedbackForm";
import { ImageComposer } from "./components/ImageComposer";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeedbackForm />
      <ImageComposer />
    </main>
  );
}
