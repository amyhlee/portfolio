"use client";

import { useState, useEffect } from "react";
import { Bot, X } from "lucide-react";
import { ChatBot } from "./ChatBot";
import { Button } from "./ui/button";

/**
 * Floating chat widget with FAB (Floating Action Button)
 *
 * Displays a fixed button in the bottom-right corner that opens
 * the chatbot in an overlay/modal when clicked.
 */
export function FloatingChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  useEffect(() => {
    // Don't show prompt if already interacted or chat is open
    if (hasInteracted || isOpen) return;

    let scrollTimer: NodeJS.Timeout;

    const handleScroll = () => {
      // Hide prompt while scrolling
      setShowPrompt(false);

      // Clear existing timer
      clearTimeout(scrollTimer);

      // Set new timer to show prompt after 2 seconds of no scrolling
      scrollTimer = setTimeout(() => {
        setShowPrompt(true);
      }, 2000);
    };

    // Initial timer (show after 2 seconds on page load)
    const initialTimer = setTimeout(() => {
      setShowPrompt(true);
    }, 2000);

    // Listen for scroll events
    window.addEventListener("scroll", handleScroll);

    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(initialTimer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [hasInteracted, isOpen]);

  const handleOpenChat = () => {
    setIsOpen(true);
    setHasInteracted(true);
    setShowPrompt(false);
  };

  return (
    <>
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={handleOpenChat}
          className="fixed bottom-6 right-6 z-50 group"
          aria-label="Open AI chat assistant"
        >
          <div className="relative">
            {/* Main button */}
            <div className="w-14 h-14 bg-gradient-to-br from-lavender to-light-lavender rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group-hover:scale-110 border-2 border-white">
              <Bot className="w-7 h-7 text-white" />
            </div>

            {/* Pulse animation ring */}
            <div className="absolute inset-0 rounded-full border-2 border-lavender opacity-50 animate-ping" />

            {/* Hover Tooltip */}
            <div className="absolute bottom-full right-0 mb-2 px-3 py-1.5 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
              Ask me anything!
              <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-gray-900" />
            </div>

            {/* Floating Prompt Text */}
            {showPrompt && !hasInteracted && (
              <div className="absolute bottom-full right-0 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                <div className="relative">
                  <div className="px-4 py-2 bg-lavender text-white text-sm rounded-lg shadow-lg whitespace-nowrap">
                    Ask me anything about Amy
                  </div>
                  {/* Arrow pointing down to button */}
                  <div className="absolute top-full right-6 -mt-1 border-8 border-transparent border-t-lavender" />
                </div>
              </div>
            )}
          </div>
        </button>
      )}

      {/* Chat Overlay */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 z-40 animate-in fade-in duration-200"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Chat Container - Centered */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in zoom-in-95 duration-300">
            <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-2xl h-[600px] flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-lavender to-light-lavender rounded-t-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">AI Assistant</h2>
                    <p className="text-xs text-white/80">Ask about Amy's experience</p>
                  </div>
                </div>

                {/* Close button */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="text-white hover:bg-white/20 h-8 w-8 p-0 rounded-full"
                  aria-label="Close chat"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Chat Content */}
              <div className="flex-1 overflow-hidden">
                <ChatBot compact />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
