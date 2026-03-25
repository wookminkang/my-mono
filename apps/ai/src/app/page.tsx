"use client";

import { useChat } from "ai/react";
import { Button, Input } from "@my-mono/ui";

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } =
    useChat();

  return (
    <main className="flex h-screen flex-col">
      <header className="border-b px-6 py-4">
        <h1 className="text-xl font-bold">AI Chat</h1>
      </header>

      <div className="flex-1 overflow-y-auto px-6 py-4">
        <div className="mx-auto max-w-2xl space-y-4">
          {messages.length === 0 && (
            <div className="py-20 text-center text-gray-400">
              <p className="text-lg">무엇이든 물어보세요</p>
            </div>
          )}
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm ${
                  message.role === "user"
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-900"
                }`}
              >
                {message.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-2xl bg-gray-100 px-4 py-2 text-sm text-gray-500">
                생각 중...
              </div>
            </div>
          )}
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-t px-6 py-4"
      >
        <div className="mx-auto flex max-w-2xl gap-2">
          <div className="flex-1">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="메시지를 입력하세요..."
              disabled={isLoading}
            />
          </div>
          <Button type="submit" disabled={isLoading || !input.trim()}>
            전송
          </Button>
        </div>
      </form>
    </main>
  );
}
