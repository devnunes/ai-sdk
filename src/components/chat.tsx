'use client'

import { useChat } from '@ai-sdk/react'
import { Bot, User2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { ChatScrollToBottomButton } from './chat-scroll-to-bottom-button'
import { Markdown } from './markdown'
import { MessageInput } from './message-input'

export function Chat() {
  const [input, setInput] = useState('')
  const { messages, status, sendMessage } = useChat()
  const containerRef = useRef<HTMLDivElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    sendMessage({ text: input })
    setInput('')
  }

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTo({
        top: containerRef.current.scrollHeight,
        behavior: 'instant',
      })
    }
  }, [])

  // useEffect(() => {
  //   if (messages.length > 0 && status === 'streaming' && containerRef.current) {
  //     containerRef.current.scrollTo({
  //       top: containerRef.current.scrollHeight,
  //       behavior: "smooth",
  //     })
  //   }
  // }, [
  //   messages,
  //   status,
  // ])

  return (
    <>
      <div className="flex-1 relative">
        <div
          ref={containerRef}
          className="space-y-6 absolute inset-0 overflow-y-scroll scrollbar scrollbar-thumb-rounded-full scrollbar-thumb-zinc-900 scrollbar-track-transparent"
        >
          {messages.map(message => {
            return (
              <div key={message.id} className="flex items-start gap-3">
                {message.role === 'user' && (
                  <div className="size-7 rounded-md bg-zinc-900 flex items-center justify-center">
                    <User2 className="size-4 text-zinc-100" />
                  </div>
                )}

                {message.role === 'assistant' && (
                  <div className="size-7 rounded-md bg-zinc-900 flex items-center justify-center">
                    <Bot className="size-4 text-zinc-400" />
                  </div>
                )}

                <div className="flex flex-col gap-4">
                  <div className="flex-1 prose prose-invert prose-zinc prose-h1:text-2xl prose-h2:text-xl prose-h3:text-lg prose-h4:text-base prose-h5:text-sm prose-h6:text-xs">
                    <Markdown>
                      {message.parts[0].type === 'text'
                        ? message.parts[0].text
                        : ''}
                    </Markdown>
                  </div>
                </div>
              </div>
            )
          })}

          <div ref={bottomRef} />
        </div>

        <ChatScrollToBottomButton
          containerRef={containerRef}
          scrollRef={bottomRef}
        />
      </div>

      <MessageInput
        disabled={status === 'streaming' || status === 'submitted'}
        value={input}
        onValueChange={e => {
          setInput(e.target.value)
        }}
        onSubmit={() => handleSubmit}
      />
    </>
  )
}
