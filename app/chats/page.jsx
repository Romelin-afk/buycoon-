'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  MapPin,
  Paperclip,
  Search,
  Send,
  Sparkles,
} from 'lucide-react';

const CURRENT_USER = {
  id: 'user_0',
  name: 'user_0',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ruth',
};

const INITIAL_CHATS = [
  {
    id: 'chat_1',
    type: 'buying',
    user: {
      name: 'Carlos Ruiz',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
      status: 'online',
    },
    product: {
      name: 'iPhone 13 Pro 256GB',
      price: '$750.00',
      image:
        'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=200&h=200&fit=crop',
    },
    messages: [
      {
        id: 1,
        sender: 'them',
        text: 'Hola user_0, ¿te interesa el iPhone? Está como nuevo.',
        time: '10:30 AM',
      },
      {
        id: 2,
        sender: 'me',
        text: '¡Hola Carlos! Sí, ¿tienes la caja original?',
        time: '10:32 AM',
      },
      {
        id: 3,
        sender: 'them',
        text: 'Sí, tengo caja, cargador y factura de compra.',
        time: '10:35 AM',
      },
    ],
    unread: 0,
    lastMessage: 'Sí, tengo caja, cargador y factura de compra.',
    lastTime: '10:35 AM',
  },
  {
    id: 'chat_2',
    type: 'selling',
    user: {
      name: 'Elena Gómez',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
      status: 'offline',
    },
    product: {
      name: 'Bicicleta de Montaña Trek',
      price: '$420.00',
      image:
        'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=200&h=200&fit=crop',
    },
    messages: [
      {
        id: 1,
        sender: 'them',
        text: '¿Sigue disponible la bicicleta?',
        time: '09:15 AM',
      },
    ],
    unread: 1,
    lastMessage: '¿Sigue disponible la bicicleta?',
    lastTime: '09:15 AM',
  },
  {
    id: 'chat_3',
    type: 'buying',
    user: {
      name: 'Soporte BuyCoon!',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=BuyCoon',
      status: 'online',
    },
    product: {
      name: 'Centro de Ayuda',
      price: 'Gratis',
      image: 'https://api.dicebear.com/7.x/identicon/svg?seed=support',
    },
    messages: [
      {
        id: 1,
        sender: 'them',
        text: 'Welcome to BuyCoon! How can we assist you today?',
        time: 'Ayer',
      },
    ],
    unread: 0,
    lastMessage: 'Welcome to BuyCoon! How can we assist you today?',
    lastTime: 'Ayer',
  },
];

function timeNow() {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function makeReply(chat, userText) {
  const t = userText.toLowerCase();

  if (t.includes('precio') || t.includes('cuanto') || t.includes('cost')) {
    return `El precio es ${chat.product.price}. Si te interesa, te puedo hacer una pequeña rebaja por cierre rápido.`;
  }

  if (t.includes('available') || t.includes('vendes') || t.includes('sigue')) {
    return `Yeah, it is still available ${chat.product.name}.`;
  }

  if (t.includes('entrega') || t.includes('donde') || t.includes('ubicación')) {
    return 'Podemos coordinar un punto medio o entrega por la plataforma si te queda mejor.';
  }

  if (t.includes('hola') || t.includes('buenas') || t.includes('hey')) {
    return `Hello! Yes, I can help you with the ${chat.product.name}. What would you like to know?`;
  }

  return 'Understood, let me check that and I\'ll confirm for you in a moment.';
}

export default function ChatsPage() {
  const [chats, setChats] = useState(INITIAL_CHATS);
  const [selectedId, setSelectedId] = useState(INITIAL_CHATS[0].id);
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [message, setMessage] = useState('');
  const [typing, setTyping] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const viewportRef = useRef(null);
  const replyTimerRef = useRef(null);

  const selectedChat = useMemo(
    () => chats.find((c) => c.id === selectedId) || chats[0],
    [chats, selectedId]
  );

  const visibleChats = useMemo(() => {
    const q = query.trim().toLowerCase();

    return chats.filter((chat) => {
      const matchesFilter = filter === 'all' || chat.type === filter;
      const matchesQuery =
        !q ||
        chat.user.name.toLowerCase().includes(q) ||
        chat.lastMessage.toLowerCase().includes(q) ||
        chat.product.name.toLowerCase().includes(q);

      return matchesFilter && matchesQuery;
    });
  }, [chats, filter, query]);

  useEffect(() => {
    if (visibleChats.length > 0 && !visibleChats.some((c) => c.id === selectedId)) {
      setSelectedId(visibleChats[0].id);
    }
  }, [visibleChats, selectedId]);

  useEffect(() => {
    if (!viewportRef.current) return;
    viewportRef.current.scrollTop = viewportRef.current.scrollHeight;
  }, [selectedChat?.messages?.length, typing]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current) clearTimeout(replyTimerRef.current);
    };
  }, []);

  const selectChat = (id) => {
    setSelectedId(id);
    setChats((prev) =>
      prev.map((chat) =>
        chat.id === id ? { ...chat, unread: 0 } : chat
      )
    );
    setMobileOpen(true);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    const text = message.trim();
    if (!text || !selectedChat) return;

    const now = timeNow();
    const outgoing = {
      id: Date.now(),
      sender: 'me',
      text,
      time: now,
    };

    const chatId = selectedChat.id;
    const snapshot = selectedChat;

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              messages: [...chat.messages, outgoing],
              lastMessage: text,
              lastTime: now,
              unread: 0,
            }
          : chat
      )
    );

    setMessage('');
    setTyping(true);

    if (replyTimerRef.current) clearTimeout(replyTimerRef.current);

    replyTimerRef.current = setTimeout(() => {
      const replyText = makeReply(snapshot, text);
      const reply = {
        id: Date.now() + 1,
        sender: 'them',
        text: replyText,
        time: timeNow(),
      };

      setChats((prev) =>
        prev.map((chat) =>
          chat.id === chatId
            ? {
                ...chat,
                messages: [...chat.messages, reply],
                lastMessage: replyText,
                lastTime: reply.time,
              }
            : chat
        )
      );

      setTyping(false);
    }, 1200);
  };

  return (
    <main className="chat-page">
      <div className="chat-shell" data-open={mobileOpen ? 'true' : 'false'}>
        <aside className="chat-sidebar">
          <div className="sidebar-header">
            <div className="brand">
              <span className="brand-mark">B!</span>
              <div>
                <h1>BuyCoon!</h1>
                <p>Mensajes</p>
              </div>
            </div>

            <button className="icon-btn" type="button" title="Nuevo chat">
              <Sparkles size={18} />
            </button>
          </div>

          <div className="search-wrap">
            <Search size={16} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar chats o mensajes..."
            />
          </div>

          <div className="tabs">
            {[
              { id: 'all', label: 'Todos' },
              { id: 'buying', label: 'Comprando' },
              { id: 'selling', label: 'Vendiendo' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`tab${filter === tab.id ? ' active' : ''}`}
                onClick={() => setFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="chat-list">
            {visibleChats.map((chat) => {
              const active = chat.id === selectedId;

              return (
                <button
                  key={chat.id}
                  type="button"
                  className={`chat-item${active ? ' active' : ''}`}
                  onClick={() => selectChat(chat.id)}
                >
                  <div className="avatar-wrap">
                    <img src={chat.user.avatar} alt={chat.user.name} />
                    <span className={`status-dot ${chat.user.status}`} />
                  </div>

                  <div className="chat-meta">
                    <div className="chat-top">
                      <strong>{chat.user.name}</strong>
                      <span>{chat.lastTime}</span>
                    </div>
                    <div className="chat-bottom">
                      <p>{chat.lastMessage}</p>
                      {chat.unread > 0 && <span className="badge">{chat.unread}</span>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="chat-main">
          {selectedChat ? (
            <>
              <header className="chat-header">
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Volver"
                >
                  <ArrowLeft size={18} />
                </button>

                <div className="header-user">
                  <div className="avatar-wrap big">
                    <img src={selectedChat.user.avatar} alt={selectedChat.user.name} />
                    <span className={`status-dot ${selectedChat.user.status}`} />
                  </div>
                  <div>
                    <h2>{selectedChat.user.name}</h2>
                    <span>
                      {selectedChat.user.status === 'online' ? 'En línea' : 'Desconectado'}
                    </span>
                  </div>
                </div>

                <div className="product-card">
                  <img src={selectedChat.product.image} alt={selectedChat.product.name} />
                  <div>
                    <strong>{selectedChat.product.name}</strong>
                    <span>{selectedChat.product.price}</span>
                  </div>
                </div>
              </header>

              <div className="messages-viewport" ref={viewportRef}>
                <div className="messages-container">
                  {selectedChat.messages.map((msg) => (
                    <div
                      key={msg.id}
                      className={`message-row ${msg.sender === 'me' ? 'me' : 'them'}`}
                    >
                      <div className="bubble">
                        <p>{msg.text}</p>
                      </div>
                      <div className="message-time">{msg.time}</div>
                    </div>
                  ))}
                </div>

                {typing && (
                  <div className="typing">
                    <span />
                    <span />
                    <span />
                  </div>
                )}
              </div>

              <footer className="chat-footer">
                <button type="button" className="composer-icon" title="Adjuntar">
                  <Paperclip size={18} />
                </button>
                <button type="button" className="composer-icon" title="Ubicación">
                  <MapPin size={18} />
                </button>

                <form className="composer" onSubmit={sendMessage}>
                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe tu propuesta..."
                    autoComplete="off"
                  />
                  <button type="submit" className="send-btn" aria-label="Enviar">
                    <Send size={16} />
                  </button>
                </form>
              </footer>
            </>
          ) : (
            <div className="empty-state">
              <div className="empty-box">
                <div className="empty-icon">💬</div>
                <h2>Tus mensajes</h2>
                <p>Selecciona una conversación para empezar a negociar en BuyCoon!</p>
              </div>
            </div>
          )}
        </section>
      </div>

      <style jsx global>{`
        .chat-page {
          width: 100%;
          min-height: 100dvh;
          background:
            radial-gradient(circle at top left, rgba(113, 107, 201, 0.16), transparent 28%),
            radial-gradient(circle at top right, rgba(139, 65, 111, 0.14), transparent 24%),
            linear-gradient(180deg, #0b0a13 0%, #090812 100%);
          color: #fff;
        }

        .chat-shell {
          height: calc(100dvh - 104px);
          display: flex;
          overflow: hidden;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .chat-sidebar {
          width: 360px;
          min-width: 360px;
          display: flex;
          flex-direction: column;
          background: rgba(12, 11, 22, 0.76);
          backdrop-filter: blur(24px) saturate(180%);
          border-right: 1px solid rgba(255, 255, 255, 0.06);
        }

        .sidebar-header,
        .chat-header,
        .chat-footer {
          padding: 18px 18px;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .brand-mark {
          width: 36px;
          height: 36px;
          display: grid;
          place-items: center;
          border-radius: 12px;
          font-weight: 800;
          background: linear-gradient(135deg, #716bc9 0%, #8b416f 100%);
          box-shadow: 0 12px 30px rgba(113, 107, 201, 0.35);
        }

        .brand h1 {
          font-size: 18px;
          line-height: 1.1;
          margin: 0;
        }

        .brand p {
          margin: 2px 0 0;
          font-size: 12px;
          color: rgba(255, 255, 255, 0.52);
        }

        .icon-btn,
        .back-btn,
        .composer-icon {
          border: none;
          background: rgba(255, 255, 255, 0.05);
          color: rgba(255, 255, 255, 0.72);
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: 0.2s ease;
        }

        .icon-btn:hover,
        .back-btn:hover,
        .composer-icon:hover {
          background: rgba(255, 255, 255, 0.1);
          color: #fff;
        }

        .icon-btn,
        .back-btn {
          width: 40px;
          height: 40px;
          border-radius: 14px;
        }

        .search-wrap {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 16px 16px 12px;
          padding: 12px 14px;
          border-radius: 16px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .search-wrap input {
          width: 100%;
          border: none;
          background: transparent;
          outline: none;
          color: #fff;
          font-size: 14px;
        }

        .search-wrap input::placeholder {
          color: rgba(255, 255, 255, 0.42);
        }

        .tabs {
          display: flex;
          gap: 8px;
          padding: 0 16px 12px;
        }

        .tab {
          border: 1px solid rgba(255, 255, 255, 0.07);
          background: rgba(255, 255, 255, 0.04);
          color: rgba(255, 255, 255, 0.64);
          border-radius: 999px;
          padding: 8px 12px;
          font-size: 12px;
          cursor: pointer;
        }

        .tab.active {
          background: rgba(113, 107, 201, 0.22);
          color: #fff;
          border-color: rgba(113, 107, 201, 0.35);
        }

        .chat-list {
          overflow: auto;
          flex: 1;
          padding-bottom: 12px;
        }

        .chat-item {
          width: 100%;
          border: none;
          background: transparent;
          color: inherit;
          display: flex;
          gap: 12px;
          padding: 14px 16px;
          cursor: pointer;
          text-align: left;
          border-top: 1px solid rgba(255, 255, 255, 0.04);
        }

        .chat-item.active {
          background: rgba(113, 107, 201, 0.12);
        }

        .chat-item:hover {
          background: rgba(255, 255, 255, 0.04);
        }

        .avatar-wrap {
          position: relative;
          flex: 0 0 auto;
        }

        .avatar-wrap img {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
          background: rgba(255, 255, 255, 0.08);
        }

        .avatar-wrap.big img {
          width: 44px;
          height: 44px;
        }

        .status-dot {
          position: absolute;
          right: 1px;
          bottom: 1px;
          width: 12px;
          height: 12px;
          border-radius: 999px;
          border: 2px solid #0c0b16;
          background: #64748b;
        }

        .status-dot.online {
          background: #34d399;
        }

        .chat-meta {
          flex: 1;
          min-width: 0;
        }

        .chat-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 4px;
        }

        .chat-top strong {
          font-size: 14px;
          font-weight: 700;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .chat-top span {
          font-size: 11px;
          color: rgba(255, 255, 255, 0.52);
          flex-shrink: 0;
        }

        .chat-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .chat-bottom p {
          margin: 0;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.62);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          min-width: 0;
        }

        .badge {
          min-width: 20px;
          height: 20px;
          padding: 0 6px;
          border-radius: 999px;
          background: #716bc9;
          color: #fff;
          display: grid;
          place-items: center;
          font-size: 11px;
          font-weight: 700;
          flex-shrink: 0;
        }

        .chat-main {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          background: rgba(8, 7, 15, 0.72);
          backdrop-filter: blur(24px) saturate(180%);
        }

        .chat-header {
          display: flex;
          align-items: center;
          gap: 14px;
          justify-content: space-between;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .header-user {
          display: flex;
          align-items: center;
          gap: 12px;
          min-width: 0;
          flex: 1;
        }

        .header-user h2 {
          margin: 0;
          font-size: 16px;
          line-height: 1.1;
        }

        .header-user span {
          display: block;
          margin-top: 3px;
          color: rgba(255, 255, 255, 0.56);
          font-size: 12px;
        }

        .product-card {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
          padding: 8px 12px;
          border-radius: 16px;
          border: 1px solid rgba(255, 255, 255, 0.07);
          background: rgba(255, 255, 255, 0.04);
        }

        .product-card img {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          object-fit: cover;
        }

        .product-card strong,
        .product-card span {
          display: block;
          font-size: 11px;
        }

        .product-card strong {
          color: #fff;
        }

        .product-card span {
          color: rgba(255, 255, 255, 0.58);
          margin-top: 2px;
        }

        .messages-viewport {
          flex: 1;
          overflow: auto;
          padding: 24px;
          background-image:
            radial-gradient(rgba(255, 255, 255, 0.08) 1px, transparent 1px);
          background-size: 18px 18px;
        }

        .messages-container {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .message-row {
          display: flex;
          flex-direction: column;
          max-width: 78%;
        }

        .message-row.me {
          align-self: flex-end;
          align-items: flex-end;
        }

        .message-row.them {
          align-self: flex-start;
        }

        .bubble {
          padding: 12px 14px;
          border-radius: 18px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.18);
        }

        .message-row.me .bubble {
          background: linear-gradient(135deg, #716bc9 0%, #8b416f 100%);
          color: #fff;
          border-bottom-right-radius: 6px;
        }

        .message-row.them .bubble {
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          border-bottom-left-radius: 6px;
        }

        .bubble p {
          margin: 0;
          font-size: 14px;
          line-height: 1.5;
        }

        .message-time {
          margin-top: 4px;
          font-size: 11px;
          color: rgba(255, 255, 255, 0.46);
        }

        .typing {
          margin-top: 14px;
          width: fit-content;
          display: flex;
          gap: 4px;
          padding: 10px 12px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.08);
        }

        .typing span {
          width: 6px;
          height: 6px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.6);
          animation: bounce 1.3s infinite ease-in-out;
        }

        .typing span:nth-child(2) {
          animation-delay: 0.15s;
        }

        .typing span:nth-child(3) {
          animation-delay: 0.3s;
        }

        .chat-footer {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 18px;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
        }

        .composer {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 10px 8px 14px;
          border-radius: 22px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.06);
        }

        .composer input {
          flex: 1;
          border: none;
          outline: none;
          background: transparent;
          color: #fff;
          font-size: 14px;
        }

        .composer input::placeholder {
          color: rgba(255, 255, 255, 0.42);
        }

        .send-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: none;
          cursor: pointer;
          color: #fff;
          background: linear-gradient(135deg, #716bc9 0%, #8b416f 100%);
          box-shadow: 0 10px 22px rgba(113, 107, 201, 0.28);
          display: grid;
          place-items: center;
        }

        .empty-state {
          flex: 1;
          display: grid;
          place-items: center;
          text-align: center;
          padding: 24px;
        }

        .empty-box {
          max-width: 420px;
        }

        .empty-icon {
          font-size: 56px;
          margin-bottom: 16px;
          opacity: 0.9;
        }

        .empty-box h2 {
          margin: 0 0 8px;
          font-size: 26px;
        }

        .empty-box p {
          margin: 0;
          color: rgba(255, 255, 255, 0.62);
          font-size: 14px;
          line-height: 1.6;
        }

        .back-btn {
          display: none;
          flex-shrink: 0;
        }

        @keyframes bounce {
          0%,
          80%,
          100% {
            transform: scale(0.65);
            opacity: 0.5;
          }
          40% {
            transform: scale(1);
            opacity: 1;
          }
        }

        @media (max-width: 900px) {
          .chat-shell {
            height: calc(100dvh - 92px);
          }

          .chat-sidebar {
            width: 320px;
            min-width: 320px;
          }

          .product-card {
            display: none;
          }
        }

        @media (max-width: 768px) {
          .chat-shell {
            position: relative;
          }

          .chat-sidebar,
          .chat-main {
            position: absolute;
            inset: 0;
            width: 100%;
            min-width: 0;
            transition: transform 0.28s ease;
          }

          .chat-shell[data-open='false'] .chat-sidebar {
            transform: translateX(0);
          }

          .chat-shell[data-open='false'] .chat-main {
            transform: translateX(100%);
          }

          .chat-shell[data-open='true'] .chat-sidebar {
            transform: translateX(-100%);
          }

          .chat-shell[data-open='true'] .chat-main {
            transform: translateX(0);
          }

          .back-btn {
            display: grid;
          }

          .chat-footer {
            padding-bottom: 16px;
          }

          .message-row {
            max-width: 86%;
          }
        }
      `}</style>
    </main>
  );
}