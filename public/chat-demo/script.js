// BuyCoon! Chat System - Logic & Mock Data

// 1. Mock Data Store
const MOCK_DATA = {
    currentUser: {
        id: 'user_0',
        name: 'Ruth',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ruth'
    },
    chats: [
        {
            id: 'chat_1',
            type: 'buying',
            user: {
                name: 'Carlos Ruiz',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Carlos',
                status: 'online'
            },
            product: {
                name: 'iPhone 13 Pro 256GB',
                price: '$750.00',
                image: 'https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=100&h=100&fit=crop'
            },
            messages: [
                { id: 1, sender: 'them', text: 'Hola Ruth, ¿te interesa el iPhone? Está como nuevo.', time: '10:30 AM', status: 'read' },
                { id: 2, sender: 'me', text: '¡Hola Carlos! Sí, ¿tienes la caja original?', time: '10:32 AM', status: 'read' },
                { id: 3, sender: 'them', text: 'Sí, tengo caja, cargador y factura de compra.', time: '10:35 AM', status: 'read' }
            ],
            unread: 0,
            lastMessage: 'Sí, tengo caja, cargador y factura de compra.',
            lastTime: '10:35 AM'
        },
        {
            id: 'chat_2',
            type: 'selling',
            user: {
                name: 'Elena Gómez',
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
                status: 'offline'
            },
            product: {
                name: 'Bicicleta de Montaña Trek',
                price: '$420.00',
                image: 'https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?w=100&h=100&fit=crop'
            },
            messages: [
                { id: 1, sender: 'them', text: '¿Sigue disponible la bicicleta?', time: '09:15 AM', status: 'read' }
            ],
            unread: 1,
            lastMessage: '¿Sigue disponible la bicicleta?',
            lastTime: '09:15 AM'
        },
        {
            id: 'chat_3',
            type: 'buying',
            user: {
                name: 'Soporte BuyCoon!',
                avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=BuyCoon',
                status: 'online'
            },
            product: {
                name: 'Centro de Ayuda',
                price: 'Gratis',
                image: 'https://api.dicebear.com/7.x/identicon/svg?seed=support'
            },
            messages: [
                { id: 1, sender: 'them', text: '¡Bienvenida a BuyCoon! ¿En qué podemos ayudarte hoy?', time: 'Ayer', status: 'read' }
            ],
            unread: 0,
            lastMessage: '¡Bienvenida a BuyCoon! ¿En qué podemos ayudarte hoy?',
            lastTime: 'Ayer'
        }
    ]
};

// 2. State Management
let currentChatId = null;
let filteredChats = [...MOCK_DATA.chats];

// 3. DOM Elements
const chatList = document.getElementById('chatList');
const emptyState = document.getElementById('emptyState');
const activeChat = document.getElementById('activeChat');
const messagesContainer = document.getElementById('messagesContainer');
const messageForm = document.getElementById('messageForm');
const messageInput = document.getElementById('messageInput');
const typingIndicator = document.getElementById('typingIndicator');
const chatMain = document.getElementById('chatMain');
const backBtn = document.getElementById('backBtn');
const filterTabs = document.querySelectorAll('.tab');
const chatSearch = document.getElementById('chatSearch');

// 4. Initialization
function init() {
    renderChatList();
    setupEventListeners();
}

// 5. Functions
function renderChatList() {
    chatList.innerHTML = '';
    filteredChats.forEach(chat => {
        const chatItem = document.createElement('div');
        chatItem.className = `chat-item ${currentChatId === chat.id ? 'active' : ''}`;
        chatItem.onclick = () => selectChat(chat.id);

        chatItem.innerHTML = `
            <div class="avatar-wrapper">
                <img src="${chat.user.avatar}" alt="${chat.user.name}">
                <span class="status-indicator ${chat.user.status}"></span>
            </div>
            <div class="chat-item-info">
                <div class="chat-item-header">
                    <h4>${chat.user.name}</h4>
                    <span class="time">${chat.lastTime}</span>
                </div>
                <div class="chat-item-footer">
                    <p>${chat.lastMessage}</p>
                    ${chat.unread > 0 ? `<span class="unread-badge">${chat.unread}</span>` : ''}
                </div>
            </div>
        `;
        chatList.appendChild(chatItem);
    });
}

function selectChat(chatId) {
    currentChatId = chatId;
    const chat = MOCK_DATA.chats.find(c => c.id === chatId);
    
    // UI Updates
    emptyState.style.display = 'none';
    activeChat.style.display = 'flex';
    chatMain.classList.add('active'); // For mobile
    
    // Header Updates
    document.getElementById('headerAvatar').src = chat.user.avatar;
    document.getElementById('headerUserName').innerText = chat.user.name;
    document.getElementById('headerUserStatus').innerText = chat.user.status === 'online' ? 'En línea' : 'Desconectado';
    document.getElementById('headerProductImg').src = chat.product.image;
    document.getElementById('headerProductName').innerText = chat.product.name;
    document.getElementById('headerProductPrice').innerText = chat.product.price;

    // Mark as read
    chat.unread = 0;
    
    renderMessages(chat.messages);
    renderChatList();
    scrollToBottom();
}

function renderMessages(messages) {
    messagesContainer.innerHTML = '';
    messages.forEach(msg => {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${msg.sender}`;
        
        msgDiv.innerHTML = `
            <div class="message-content">
                <p>${msg.text}</p>
            </div>
            <div class="message-meta">
                <span>${msg.time}</span>
                ${msg.sender === 'me' ? `<span class="read-status">✓✓</span>` : ''}
            </div>
        `;
        messagesContainer.appendChild(msgDiv);
    });
}

function sendMessage(e) {
    e.preventDefault();
    const text = messageInput.value.trim();
    if (!text || !currentChatId) return;

    const chat = MOCK_DATA.chats.find(c => c.id === currentChatId);
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const newMsg = {
        id: Date.now(),
        sender: 'me',
        text: text,
        time: now,
        status: 'sent'
    };

    chat.messages.push(newMsg);
    chat.lastMessage = text;
    chat.lastTime = now;

    messageInput.value = '';
    renderMessages(chat.messages);
    renderChatList();
    scrollToBottom();

    // Simulate Bot Response
    simulateResponse(chat, text);
}

function simulateResponse(chat, userText) {
    setTimeout(() => {
        typingIndicator.style.display = 'flex';
        scrollToBottom();

        setTimeout(() => {
            typingIndicator.style.display = 'none';
            
            let responseText = "Entendido, lo reviso y te aviso.";
            const lowerText = userText.toLowerCase();

            if (lowerText.includes("precio") || lowerText.includes("cuanto")) {
                responseText = `El precio es ${chat.product.price}, pero podríamos negociar un poco si te lo llevas hoy.`;
            } else if (lowerText.includes("disponible") || lowerText.includes("vendes")) {
                responseText = `¡Sí! Todavía está disponible el ${chat.product.name}.`;
            } else if (lowerText.includes("donde") || lowerText.includes("entrega")) {
                responseText = "Podemos vernos en un punto medio o puedo enviártelo por la plataforma.";
            } else if (lowerText.includes("hola") || lowerText.includes("buenas")) {
                responseText = `¡Hola! Qué bueno que te interese mi ${chat.product.name}. ¿Tienes alguna duda específica?`;
            }

            const responseMsg = {
                id: Date.now(),
                sender: 'them',
                text: responseText,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                status: 'read'
            };

            chat.messages.push(responseMsg);
            chat.lastMessage = responseText;
            chat.lastTime = responseMsg.time;
            
            if (currentChatId === chat.id) {
                renderMessages(chat.messages);
                scrollToBottom();
            }
            renderChatList();
        }, 2000);
    }, 1000);
}

function scrollToBottom() {
    const viewport = document.getElementById('messagesViewport');
    viewport.scrollTop = viewport.scrollHeight;
}

function setupEventListeners() {
    messageForm.onsubmit = sendMessage;

    backBtn.onclick = () => {
        chatMain.classList.remove('active');
    };

    filterTabs.forEach(tab => {
        tab.onclick = () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filter = tab.dataset.filter;
            
            if (filter === 'all') {
                filteredChats = [...MOCK_DATA.chats];
            } else {
                filteredChats = MOCK_DATA.chats.filter(c => c.type === filter);
            }
            renderChatList();
        };
    });

    chatSearch.oninput = (e) => {
        const term = e.target.value.toLowerCase();
        filteredChats = MOCK_DATA.chats.filter(c => 
            c.user.name.toLowerCase().includes(term) || 
            c.lastMessage.toLowerCase().includes(term)
        );
        renderChatList();
    };
}

// Start the app
init();