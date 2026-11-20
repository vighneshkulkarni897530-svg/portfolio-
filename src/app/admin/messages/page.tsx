"use client";

import React, { useState, useEffect } from "react";
import { Mail, Trash2, CheckCircle2, Clock, Reply, Search, Check, RefreshCw } from "lucide-react";

interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  subject?: string | null;
  message: string;
  read: boolean;
  replied: boolean;
  ipAddress?: string | null;
  createdAt: string;
}

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "unread" | "read">("all");
  const [search, setSearch] = useState("");

  const loadMessages = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/messages");
      const data = await res.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Failed to load messages:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMessages();
  }, []);

  const handleToggleRead = async (id: string, currentRead: boolean) => {
    try {
      const res = await fetch(`/api/admin/messages/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: !currentRead }),
      });
      if (!res.ok) throw new Error("Failed to update status");
      await loadMessages();
    } catch (err) {
      alert("Error: " + (err as Error).message);
    }
  };

  const handleDelete = async (id: string, senderName: string) => {
    if (!confirm(`Delete message from ${senderName}?`)) return;

    try {
      const res = await fetch(`/api/admin/messages/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed to delete message");
      await loadMessages();
    } catch (err) {
      alert("Error: " + (err as Error).message);
    }
  };

  const filtered = messages.filter((m) => {
    const matchesFilter =
      filter === "all" ? true : filter === "unread" ? !m.read : m.read;
    const matchesSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.email.toLowerCase().includes(search.toLowerCase()) ||
      (m.subject && m.subject.toLowerCase().includes(search.toLowerCase())) ||
      m.message.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-purple-500/20">
        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight flex items-center space-x-2.5">
            <Mail className="w-6 h-6 text-pink-400" />
            <span>Contact Messages</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Client inquiries, recruitment requests, and project collaboration messages stored in PostgreSQL.
          </p>
        </div>

        <button
          type="button"
          onClick={loadMessages}
          className="px-3.5 py-2 rounded-xl bg-[#0c1021] hover:bg-purple-950/40 border border-purple-500/30 text-purple-300 text-xs font-bold flex items-center space-x-1.5 self-start sm:self-auto cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by sender, email, subject, or keywords..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0c1021] border border-purple-500/30 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-purple-400"
          />
        </div>

        <div className="flex items-center space-x-2 w-full sm:w-auto">
          {(["all", "unread", "read"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setFilter(mode)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all ${
                filter === mode
                  ? "bg-purple-600 text-white shadow"
                  : "bg-[#0c1021] border border-purple-500/20 text-slate-400 hover:text-white"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="p-12 text-center text-xs text-slate-400 font-mono">
          Loading client inquiries...
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-12 text-center rounded-3xl bg-[#0c1021] border border-purple-500/20 space-y-2">
          <Mail className="w-8 h-8 mx-auto text-slate-600" />
          <p className="text-sm font-bold text-white">No messages matching criteria</p>
          <p className="text-xs text-slate-400">Inbound inquiries will appear here automatically.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((msg) => (
            <div
              key={msg.id}
              className={`p-5 rounded-2xl border transition-all ${
                msg.read
                  ? "bg-[#0c1021]/60 border-purple-500/15 text-slate-400"
                  : "bg-[#0f142b] border-pink-500/40 text-white shadow-lg shadow-pink-950/20"
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-purple-500/15">
                <div className="flex items-center space-x-3">
                  <span className="font-bold text-sm text-white">{msg.name}</span>
                  <span className="text-xs text-purple-300 font-mono">{msg.email}</span>
                  {!msg.read && (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-bold bg-pink-500/20 text-pink-300 border border-pink-500/40">
                      NEW
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-3 text-slate-500 font-mono text-xs">
                  <span className="flex items-center space-x-1">
                    <Clock className="w-3 h-3" />
                    <span>{new Date(msg.createdAt).toLocaleString()}</span>
                  </span>
                </div>
              </div>

              <div className="py-3 space-y-1.5">
                <p className="text-xs font-semibold text-purple-200">
                  Subject: {msg.subject || "No Subject"}
                </p>
                <p className="text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                  {msg.message}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-purple-500/15 text-xs">
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => handleToggleRead(msg.id, msg.read)}
                    className="px-2.5 py-1 rounded-lg bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 text-xs font-medium transition-colors"
                  >
                    {msg.read ? "Mark Unread" : "Mark as Read"}
                  </button>

                  <a
                    href={`mailto:${msg.email}?subject=Re: ${encodeURIComponent(msg.subject || "Portfolio Inquiry")}`}
                    className="px-2.5 py-1 rounded-lg bg-pink-500/10 hover:bg-pink-500/20 text-pink-300 text-xs font-medium flex items-center space-x-1 transition-colors"
                  >
                    <Reply className="w-3 h-3" />
                    <span>Reply via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(msg.id, msg.name)}
                  className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                  title="Delete message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
