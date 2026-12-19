"use client";

import { Button } from "@/components/ui/button";

export default function Navigation() {
  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/20 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div
          className="text-2xl font-heading font-semibold"
          style={{ color: "#d4c5e0" }}
        >
          Amy Lee
        </div>
        <Button
          onClick={scrollToContact}
          variant="outline"
          className="bg-white/20 border-white/30 hover:bg-white/30 backdrop-blur-sm transition-all duration-300 font-body"
          style={{ color: "#d4c5e0" }}
        >
          Contact
        </Button>
      </div>
    </nav>
  );
}
