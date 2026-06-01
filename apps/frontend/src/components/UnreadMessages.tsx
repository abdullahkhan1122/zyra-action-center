import type { Message } from "../types";

export function UnreadMessages({ messages, unreadCount }: { messages: Message[]; unreadCount: number }) {
  const getSenderInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .join("")
      .slice(0, 2);
  };

  const getAvatarGradient = (name: string) => {
    const hash = name.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const gradients = [
      "linear-gradient(135deg, #1d4ed8 0%, #2563eb 100%)",
      "linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)",
      "linear-gradient(135deg, #1e3a8a 0%, #2563eb 100%)",
      "linear-gradient(135deg, #1e429f 0%, #60a5fa 100%)",
    ];
    return gradients[hash % gradients.length];
  };

  return (
    <section className="context-panel message-panel" aria-labelledby="messages-title">
      <div className="panel-heading compact">
        <div>
          <p className="section-kicker message-kicker">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
              style={{ width: "12px", height: "12px" }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75"
              />
            </svg>
            Inbox
          </p>
        </div>
      </div>

      {messages.length > 0 ? (
        <div className="message-list">
          {messages.map((message) => (
            <article className={`message-item ${message.read ? "is-read" : "is-unread"}`} key={message.id}>
              <div className="message-header">
                <div className="sender-avatar" style={{ background: getAvatarGradient(message.from) }} aria-hidden="true">
                  {getSenderInitials(message.from)}
                </div>
                <div className="message-title-block">
                  <h3>{message.subject}</h3>
                  <p className="message-from">{message.from}</p>
                </div>
                <span className={`message-status ${message.read ? "read" : "unread"}`}>
                  {message.read ? "Read" : "Unread"}
                </span>
              </div>
              <p>{message.preview}</p>
              <div className="message-footer">
                <time dateTime={message.receivedAt}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="2.5"
                    stroke="currentColor"
                    style={{ width: "12px", height: "12px" }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {formatDateTime(message.receivedAt)}
                </time>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">Inbox clear</div>
          <p className="muted">No messages for this student.</p>
        </div>
      )}
    </section>
  );
}

function formatDateTime(date: string) {
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
  }).format(new Date(date));
}
