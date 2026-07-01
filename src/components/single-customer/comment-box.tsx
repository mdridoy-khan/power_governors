import useAuthAxios from "@/hooks/useAuthAxios";
import { formatDateTime } from "@/utils/date";
import { File, Paperclip, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export type CommentAttachment = {
  name: string;
  url: string;
};

export type CommentItem = {
  id: string;
  content: string;
  timestamp: string;
  attachment?: CommentAttachment | null;
};

type Props = {
  userId: number;
};

export default function CommentBox({ userId }: Props) {
  const axios = useAuthAxios();

  const [comments, setComments] = useState<CommentItem[]>([]);
  const [input, setInput] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // -------------------------
  // Detect image
  // -------------------------
  const isImage = (url: string) => /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(url);

  // -------------------------
  // Fetch Comments
  // -------------------------
  const fetchComments = async () => {
    try {
      const res = await axios.get(`/comments/${userId}`);

      const formatted: CommentItem[] = res?.data?.data.map((item: any) => ({
        id: String(item.id),
        content: item.comment,
        timestamp: new Date(item.created_at).toLocaleString(),
        attachment: item.file
          ? {
              name: item.file.split("/").pop() ?? item.file,
              url: `${import.meta.env.VITE_BASE_URL}/${item.file}`,
            }
          : null,
      }));

      setComments(formatted);
    } catch (error) {
      console.error("Error fetching comments:", error);
    }
  };

  useEffect(() => {
    if (!userId) return;

    const loadMessages = async () => {
      await fetchComments();
    };

    loadMessages();
  }, [userId]);

  // -------------------------
  // Send Comment
  // -------------------------
  const sendComment = async () => {
    if (!input.trim() && !file) return;

    try {
      const formData = new FormData();

      formData.append("customer_id", String(userId));
      formData.append("comment", input.trim() || "Attachment");

      if (file) {
        formData.append("file", file);
      }

      await axios.post(`/comments/${userId}`, formData);

      setInput("");
      setFile(null);
      setPreview(null);

      fetchComments();
    } catch (error) {
      console.error("Error sending comment:", error);
    }
  };

  // -------------------------
  // File Select
  // -------------------------
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;

    if (selected) {
      setFile(selected);

      if (selected.type.startsWith("image/")) {
        setPreview(URL.createObjectURL(selected));
      } else {
        setPreview(null);
      }
    }
  };

  return (
    <div className="flex h-[500px] w-full flex-col bg-background">
      {/* Comment List */}
      <div className="flex-1 space-y-3 overflow-y-auto p-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="rounded-lg border bg-muted/30 p-3 text-sm"
          >
            {comment.content && <p>{comment.content}</p>}

            {comment.attachment && (
              <div className="mt-2">
                <button
                  onClick={() => {
                    const link = document.createElement("a");
                    link.href = comment.attachment!.url;
                    link.download = comment.attachment!.name;
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                  }}
                  className="flex flex-col items-start gap-1"
                >
                  {isImage(comment.attachment.url) ? (
                    <img
                      src={comment.attachment.url}
                      alt="attachment"
                      className="max-h-40 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex items-center gap-2 text-xs text-blue-500 hover:underline">
                      <File className="h-3 w-3" />
                      {comment.attachment.name}
                    </div>
                  )}
                </button>
              </div>
            )}

            <p className="mt-1 text-[10px] text-muted-foreground">
                {formatDateTime(comment.timestamp)}
            </p>
          </div>
        ))}
      </div>

      {/* Input Area */}
      <div className="border-t p-3">
        {/* Preview */}
        {file && (
          <div className="mb-2 rounded-lg border bg-muted/40 p-3">
            {preview ? (
              <img
                src={preview}
                alt="preview"
                className="mb-2 max-h-40 rounded-lg object-cover"
              />
            ) : (
              <div className="flex items-center gap-2 text-xs">
                <File className="h-4 w-4" />
                <span className="flex-1 truncate">{file.name}</span>
              </div>
            )}

            <button
              onClick={() => {
                setFile(null);
                setPreview(null);
              }}
              className="mt-2 flex items-center gap-1 text-xs text-red-500 hover:underline hover:text-primary transition cursor-pointer"
            >
              <X className="h-3 w-3" />
              Remove
            </button>
          </div>
        )}

        <div className="flex items-center gap-2 rounded-xl border bg-muted/40 p-2">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted transition cursor-pointer"
          >
            <Paperclip className="h-4 w-4" />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            className="hidden"
            onChange={handleFileChange}
          />

          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                sendComment();
              }
            }}
            placeholder="Write a comment..."
            className="flex-1 bg-transparent px-2 text-sm outline-none border-none!"
          />

          <button
            onClick={sendComment}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-primary text-primary-foreground hover:opacity-90 hover:text-primary transition"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// import useAuthAxios from "@/hooks/useAuthAxios"
// import { File, Paperclip, Send } from "lucide-react"
// import { useEffect, useRef, useState } from "react"

// export type ChatAttachment = {
//   name: string
//   url: string
//   type?: string
// }

// export type ChatMessage = {
//   id: string
//   content: string
//   sender: "me" | "other"
//   timestamp: string
//   attachment?: ChatAttachment | null
// }

// type Props = {
//   userId: number
// }

// export default function CommentBox({ userId }: Props) {

//   const axios = useAuthAxios()
//   const [messages, setMessages] = useState<ChatMessage[]>([])
//   const [input, setInput] = useState("")
//   const [file, setFile] = useState<File | null>(null)

//   const fileInputRef = useRef<HTMLInputElement | null>(null)
//   const bottomRef = useRef<HTMLDivElement | null>(null)

//   const currentUserId = userId

//   // -------------------------
//   // Fetch Messages
//   // -------------------------
//   const fetchMessages = async () => {
//     try {
//       const res = await axios.get(`/comments/${userId}`)

//       const formattedMessages: ChatMessage[] = res?.data?.data.map((item: any) => ({
//         id: String(item.id),
//         content: item.comment,
//         sender: Number(item.sender_id) === currentUserId ? "me" : "other",
//         timestamp: new Date(item.created_at).toLocaleTimeString(),
//         attachment: item.file
//           ? {
//               name: item.file,
//               url: item.file,
//             }
//           : null,
//       }))

//       setMessages(formattedMessages)
//     } catch (error) {
//       console.error("Error fetching messages:", error)
//     }
//   }

//     useEffect(() => {
//     if (!userId) return;

//     const loadMessages = async () => {
//         await fetchMessages();
//     };

//     loadMessages();
//     }, [userId]);

//   // -------------------------
//   // Auto Scroll
//   // -------------------------
//   useEffect(() => {
//     bottomRef.current?.scrollIntoView({ behavior: "smooth" })
//   }, [messages])

//   // -------------------------
//   // Send Message
//   // -------------------------
//   const sendMessage = async () => {
//     if (!input.trim() && !file) return

//     try {
//       const formData = new FormData()
//       formData.append("customer_id", String(userId))
//       formData.append("comment", input)

//       if (file) {
//         formData.append("file", file)
//       }

//       const res = await axios.post(`/comments/${userId}`, formData)

//       const newMsg = res?.data?.data

//       const formatted: ChatMessage = {
//         id: String(newMsg.id),
//         content: newMsg.comment,
//         sender: "me",
//         timestamp: new Date(newMsg.created_at).toLocaleTimeString(),
//         attachment: file
//           ? {
//               name: file.name,
//               url: URL.createObjectURL(file),
//               type: file.type,
//             }
//           : null,
//       }

//       setMessages((prev) => [...prev, formatted])

//       setInput("")
//       setFile(null)
//     } catch (error) {
//       console.error("Error sending message:", error)
//     }
//   }

//   return (
//     <div className="flex h-[500px] w-full flex-col overflow-hidden bg-background pt-6">
//       {/* Messages */}
//       <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
//         {messages.map((msg) => (
//           <MessageBubble key={msg.id} message={msg} />
//         ))}
//         <div ref={bottomRef} />
//       </div>

//       {/* Input */}
//       <div className="border-t p-3">
//         {file && (
//           <div className="mb-2 flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-xs">
//             <File className="h-4 w-4" />
//             <span className="flex-1 truncate">{file.name}</span>
//             <button
//               onClick={() => setFile(null)}
//               className="text-muted-foreground hover:underline"
//             >
//               Remove
//             </button>
//           </div>
//         )}

//         <div className="flex items-center gap-2 rounded-xl border bg-muted/40 p-2">
//           <button
//             type="button"
//             onClick={() => fileInputRef.current?.click()}
//             className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
//           >
//             <Paperclip className="h-4 w-4" />
//           </button>

//           <input
//             ref={fileInputRef}
//             type="file"
//             className="hidden"
//             onChange={(e) => setFile(e.target.files?.[0] ?? null)}
//           />

//           <input
//             value={input}
//             onChange={(e) => setInput(e.target.value)}
//             onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//             placeholder="Type a message..."
//             className="flex-1 bg-transparent px-2 text-sm outline-none border-none!"
//           />

//           <button
//             onClick={sendMessage}
//             className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-primary text-primary-foreground transition hover:opacity-90"
//           >
//             <Send className="h-4 w-4" />
//           </button>
//         </div>
//       </div>
//     </div>
//   )
// }

// function MessageBubble({ message }: { message: ChatMessage }) {
//   const isMe = message.sender === "me"

//   return (
//     <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
//       <div
//         className={`max-w-[70%] rounded-2xl px-3 py-2 text-sm ${
//           isMe
//             ? "bg-primary text-primary-foreground rounded-br-sm"
//             : "bg-gray-50 rounded-bl-sm"
//         }`}
//       >
//         {message.content && <p>{message.content}</p>}

//         {message.attachment && (
//           <a
//             href={message.attachment.url}
//             target="_blank"
//             rel="noreferrer"
//             className="mt-2 flex items-center gap-2 rounded-lg border bg-background/60 px-2 py-1 text-xs hover:underline"
//           >
//             <File className="h-3 w-3" />
//             <span className="truncate">{message.attachment.name}</span>
//           </a>
//         )}

//         <p className="mt-1 text-[10px] opacity-60">{message.timestamp}</p>
//       </div>
//     </div>
//   )
// }

// import { File, Paperclip, Send } from "lucide-react"
// import { useEffect, useRef, useState } from "react"

// export type ChatAttachment = {
//     name: string
//     url: string
//     type?: string
// }

// export type ChatMessage = {
//     id: string
//     content: string
//     sender: "me" | "other"
//     timestamp: string
//     attachment?: ChatAttachment | null
// }

// export default function CommentBox() {
//     const [messages, setMessages] = useState<ChatMessage[]>([
//         {
//             id: "1",
//             content: "Hey! How can I help you today?",
//             sender: "other",
//             timestamp: new Date().toLocaleTimeString(),
//         },
//     ])

//     const [input, setInput] = useState("")
//     const [file, setFile] = useState<File | null>(null)
//     const fileInputRef = useRef<HTMLInputElement | null>(null)
//     const bottomRef = useRef<HTMLDivElement | null>(null)

//     useEffect(() => {
//         bottomRef.current?.scrollIntoView({ behavior: "smooth" })
//     }, [messages])

//     const sendMessage = () => {
//         if (!input.trim() && !file) return

//         const attachment = file
//             ? {
//                 name: file.name,
//                 url: URL.createObjectURL(file),
//                 type: file.type,
//             }
//             : null

//         const newMessage: ChatMessage = {
//             id: crypto.randomUUID(),
//             content: input,
//             sender: "me",
//             timestamp: new Date().toLocaleTimeString(),
//             attachment,
//         }

//         setMessages((prev) => [...prev, newMessage])
//         setInput("")
//         setFile(null)

//         // fake reply
//         setTimeout(() => {
//             setMessages((prev) => [
//                 ...prev,
//                 {
//                     id: crypto.randomUUID(),
//                     content: "Got it 👍",
//                     sender: "other",
//                     timestamp: new Date().toLocaleTimeString(),
//                 },
//             ])
//         }, 800)
//     }

//     return (
//         <div className="flex h-[500px] w-full flex-col overflow-hidden bg-background pt-6">
//             {/* Header */}
//             {/* <div className="flex items-center justify-between border-b px-4 py-3">
//                 <div className="flex items-center gap-3">
//                     <div className="h-10 w-10 rounded-full bg-primary/10" />
//                     <div>
//                         <p className="text-sm font-semibold">Support Chat</p>
//                         <p className="text-xs text-muted-foreground">Online</p>
//                     </div>
//                 </div>
//             </div> */}

//             {/* Messages */}
//             <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
//                 {messages.map((msg) => (
//                     <MessageBubble key={msg.id} message={msg} />
//                 ))}
//                 <div ref={bottomRef} />
//             </div>

//             {/* Input */}
//             <div className="border-t p-3">
//                 {file && (
//                     <div className="mb-2 flex items-center gap-2 rounded-lg border bg-muted/40 px-3 py-2 text-xs">
//                         <File className="h-4 w-4" />
//                         <span className="flex-1 truncate">{file.name}</span>
//                         <button
//                             onClick={() => setFile(null)}
//                             className="text-muted-foreground hover:underline"
//                         >
//                             Remove
//                         </button>
//                     </div>
//                 )}

//                 <div className="flex items-center gap-2 rounded-xl border bg-muted/40 p-2">
//                     <button
//                         type="button"
//                         onClick={() => fileInputRef.current?.click()}
//                         className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-muted"
//                     >
//                         <Paperclip className="h-4 w-4" />
//                     </button>

//                     <input
//                         ref={fileInputRef}
//                         type="file"
//                         className="hidden"
//                         onChange={(e) => setFile(e.target.files?.[0] ?? null)}
//                     />

//                     <input
//                         value={input}
//                         onChange={(e) => setInput(e.target.value)}
//                         onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                         placeholder="Type a message..."
//                         className="flex-1 bg-transparent px-2 text-sm outline-none border-none!"
//                     />

//                     <button
//                         onClick={sendMessage}
//                         className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-primary text-primary-foreground transition hover:opacity-90"
//                     >
//                         <Send className="h-4 w-4" />
//                     </button>
//                 </div>
//             </div>
//         </div>
//     )
// }

// function MessageBubble({ message }: { message: ChatMessage }) {
//     const isMe = message.sender === "me"

//     return (
//         <div className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
//             <div
//                 className={`max-w-[70%] rounded-2xl px-3 py-2 text-sm ${isMe
//                         ? "bg-primary text-primary-foreground rounded-br-sm"
//                         : "bg-gray-50 rounded-bl-sm"
//                     }`}
//             >
//                 {message.content && <p>{message.content}</p>}

//                 {message.attachment && (
//                     <a
//                         href={message.attachment.url}
//                         target="_blank"
//                         rel="noreferrer"
//                         className="mt-2 flex items-center gap-2 rounded-lg border bg-background/60 px-2 py-1 text-xs hover:underline"
//                     >
//                         <File className="h-3 w-3" />
//                         <span className="truncate">{message.attachment.name}</span>
//                     </a>
//                 )}

//                 <p className="mt-1 text-[10px] opacity-60">{message.timestamp}</p>
//             </div>
//         </div>
//     )
// }
