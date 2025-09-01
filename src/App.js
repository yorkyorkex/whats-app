import React, { useState, useRef, useEffect } from 'react';
import './App.css';

function App() {
  const [selectedChat, setSelectedChat] = useState(null);
  const [currentView, setCurrentView] = useState('chats');
  const [searchQuery, setSearchQuery] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showAttachMenu, setShowAttachMenu] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [showMessageMenu, setShowMessageMenu] = useState(false);
  const [replyingTo, setReplyingTo] = useState(null);
  const [typingUsers, setTypingUsers] = useState(new Set());
  const [isRecording, setIsRecording] = useState(false);
  const messagesEndRef = useRef(null);

  const [messages, setMessages] = useState({
    1: [
      { id: 1, text: "Hey! How's your day going?", sender: "contact", time: "10:30", status: "read", type: "text", reactions: { "❤️": 1 } },
      { id: 2, text: "Pretty good! Just finished a great workout 💪", sender: "me", time: "10:32", status: "read", type: "text" },
      { id: 3, text: "That's awesome! I should get back to the gym too", sender: "contact", time: "10:35", status: "read", type: "text" },
      { id: 4, text: "You definitely should! Want to go together sometime?", sender: "me", time: "10:36", status: "read", type: "text" },
      { id: 5, text: "🔊 Voice message", sender: "contact", time: "10:37", status: "read", type: "voice", duration: "0:15" },
    ],
    2: [
      { id: 6, text: "Are we still meeting for lunch today?", sender: "contact", time: "11:15", status: "read", type: "text" },
      { id: 7, text: "Of course! 12:30 at our usual spot?", sender: "me", time: "11:16", status: "read", type: "text" },
      { id: 8, text: "Perfect! Can't wait to catch up 😊", sender: "contact", time: "11:17", status: "read", type: "text" },
      { id: 9, text: "📸 Photo", sender: "contact", time: "11:18", status: "read", type: "image", imageUrl: "https://via.placeholder.com/200x150/25D366/FFFFFF?text=Lunch+Menu" },
    ],
    3: [
      { id: 10, text: "Check out this amazing project I've been working on!", sender: "contact", time: "09:45", status: "read", type: "text" },
      { id: 11, text: "Wow, that sounds really exciting! Tell me more about it", sender: "me", time: "09:47", status: "read", type: "text" },
      { id: 12, text: "📄 Project_Proposal.pdf", sender: "contact", time: "09:48", status: "read", type: "document", fileName: "Project_Proposal.pdf", fileSize: "2.4 MB" },
    ],
    4: [
      { id: 13, text: "Welcome to our development team! 🎉", sender: "contact", time: "08:30", status: "read", type: "text" },
      { id: 14, text: "Thanks for having me! Excited to contribute", sender: "me", time: "08:32", status: "read", type: "text" },
      { id: 15, text: "We're glad to have you on board!", sender: "other", time: "08:33", status: "read", type: "text", senderName: "Alex Designer" },
      { id: 16, text: "Let's build something amazing together! 🚀", sender: "other", time: "08:34", status: "read", type: "text", senderName: "Emma Developer" },
    ]
  });

  const [chats, setChats] = useState([
    { 
      id: 1, 
      name: "John Smith", 
      lastMessage: "🔊 Voice message", 
      time: "10:37", 
      avatar: "https://i.pravatar.cc/150?img=1",
      online: true,
      lastSeen: "online",
      unread: 0,
      type: "private",
      phone: "+1 (555) 123-4567",
      about: "Living life to the fullest! 🌟"
    },
    { 
      id: 2, 
      name: "Sarah Wilson", 
      lastMessage: "📸 Photo", 
      time: "11:18", 
      avatar: "https://i.pravatar.cc/150?img=2",
      online: false,
      lastSeen: "last seen today at 11:20 AM",
      unread: 2,
      type: "private",
      phone: "+1 (555) 234-5678", 
      about: "Coffee lover ☕ | Travel enthusiast ✈️"
    },
    { 
      id: 3, 
      name: "Mike Johnson", 
      lastMessage: "📄 Project_Proposal.pdf", 
      time: "09:48", 
      avatar: "https://i.pravatar.cc/150?img=3",
      online: false,
      lastSeen: "last seen today at 2:15 PM",
      unread: 0,
      type: "private",
      phone: "+1 (555) 345-6789",
      about: "Software Engineer | Tech enthusiast 💻"
    },
    { 
      id: 4, 
      name: "Dev Team 💻", 
      lastMessage: "Let's build something amazing together! 🚀", 
      time: "08:34", 
      avatar: "https://i.pravatar.cc/150?img=4",
      online: true,
      lastSeen: "",
      unread: 3,
      type: "group",
      members: ["You", "John Smith", "Sarah Wilson", "Mike Johnson", "Alex Designer", "Emma Developer"],
      description: "Our awesome development team collaboration space"
    }
  ]);

  // Enhanced auto-reply system with typing simulation
  const autoReplies = {
    1: [
      "That sounds great! 😊",
      "I'm totally up for that!",
      "Haha, you always know what to say! 😄",
      "Thanks for sharing that with me",
      "Let me think about it for a sec...",
      "Absolutely! Count me in 🙌",
      "I'm on my way right now!",
      "You got it, buddy! 👍",
      "That's really awesome news!",
      "I couldn't agree more! 💯"
    ],
    2: [
      "Oh that's so interesting! ✨",
      "I love that idea so much!",
      "You're absolutely right about that 💕",
      "That sounds perfect to me!",
      "Count me in, I'm excited! 🎉",
      "Great suggestion as always!",
      "I'm really excited about this! 😍",
      "Thanks for letting me know! 💫",
      "Definitely! Can't wait! ⭐",
      "You're the best! 🥰"
    ],
    3: [
      "Nice work on that project! 👨‍💻",
      "I'm really impressed with this",
      "That's incredibly helpful, thanks!",
      "You make a great point there",
      "Makes perfect sense to me",
      "I'll definitely check that out",
      "Thanks for the detailed update",
      "Looks excellent from my perspective",
      "Outstanding job as always! 🏆",
      "I really appreciate your work"
    ],
    4: [
      "Thanks everyone for the great work! 🙏",
      "Excellent teamwork as usual! 💪",
      "Let's make this happen together!",
      "I'll get started on that right away",
      "Sounds like a solid plan, team! 📋",
      "Thanks for keeping us updated",
      "I'll review this and get back to you",
      "Good catch, team! 👀",
      "I completely agree with the team",
      "Let's build something amazing! 🚀"
    ]
  };

  const statusUpdates = [
    {
      id: 1,
      name: "My Status",
      avatar: "https://i.pravatar.cc/150?img=5",
      time: "Tap to add status update",
      isOwn: true
    },
    {
      id: 2,
      name: "John Smith",
      avatar: "https://i.pravatar.cc/150?img=1",
      time: "25 minutes ago",
      viewed: false,
      statusText: "At the gym 💪"
    },
    {
      id: 3,
      name: "Sarah Wilson",
      avatar: "https://i.pravatar.cc/150?img=2", 
      time: "1 hour ago",
      viewed: true,
      statusText: "Coffee time ☕"
    }
  ];

  const callHistory = [
    {
      id: 1,
      name: "John Smith",
      avatar: "https://i.pravatar.cc/150?img=1",
      time: "Today, 2:30 PM",
      type: "voice",
      direction: "outgoing",
      duration: "5:23",
      quality: "good"
    },
    {
      id: 2,
      name: "Sarah Wilson", 
      avatar: "https://i.pravatar.cc/150?img=2",
      time: "Yesterday, 11:45 AM",
      type: "video",
      direction: "incoming",
      missed: true
    },
    {
      id: 3,
      name: "Dev Team 💻",
      avatar: "https://i.pravatar.cc/150?img=4",
      time: "Yesterday, 8:15 PM",
      type: "voice",
      direction: "outgoing",
      duration: "12:45",
      quality: "excellent"
    }
  ];

  const emojis = ['😀', '😂', '❤️', '😍', '😊', '👍', '👏', '🎉', '🔥', '💯', '🙌', '💪', '✨', '⭐', '💕'];

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedChat]);

  const scrollToBottom = () => {
    if (messagesEndRef.current && messagesEndRef.current.scrollIntoView) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const simulateTyping = (chatId) => {
    setTypingUsers(prev => new Set([...prev, chatId]));
    
    setTimeout(() => {
      setTypingUsers(prev => {
        const newSet = new Set(prev);
        newSet.delete(chatId);
        return newSet;
      });
    }, 2000 + Math.random() * 2000);
  };

  const sendMessage = () => {
    if (newMessage.trim() && selectedChat) {
      const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const messageId = Date.now();
      
      const newMsg = {
        id: messageId,
        text: newMessage,
        sender: "me",
        time: currentTime,
        status: "sending",
        type: "text",
        replyTo: replyingTo
      };

      setMessages(prev => ({
        ...prev,
        [selectedChat]: [...(prev[selectedChat] || []), newMsg]
      }));
      
      setNewMessage('');
      setShowEmojiPicker(false);
      setReplyingTo(null);
      
      // Update last message in chat list
      setChats(prev => prev.map(chat => 
        chat.id === selectedChat 
          ? { ...chat, lastMessage: newMessage, time: currentTime }
          : chat
      ));

      // Simulate message status changes
      setTimeout(() => {
        setMessages(prev => ({
          ...prev,
          [selectedChat]: prev[selectedChat].map(msg => 
            msg.id === messageId ? { ...msg, status: "delivered" } : msg
          )
        }));
      }, 1000);

      // Simulate typing and auto-reply
      if (autoReplies[selectedChat]) {
        simulateTyping(selectedChat);
        
        setTimeout(() => {
          const replies = autoReplies[selectedChat];
          const randomReply = replies[Math.floor(Math.random() * replies.length)];
          const replyTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const replyId = Date.now() + Math.random();
          
          const autoReply = {
            id: replyId,
            text: randomReply,
            sender: selectedChat === 4 ? "other" : "contact",
            time: replyTime,
            status: "read",
            type: "text",
            senderName: selectedChat === 4 ? "Alex Designer" : undefined
          };
          
          setMessages(prev => ({
            ...prev,
            [selectedChat]: [...(prev[selectedChat] || []), autoReply]
          }));

          // Update chat last message
          setChats(prev => prev.map(chat => 
            chat.id === selectedChat 
              ? { ...chat, lastMessage: randomReply, time: replyTime, unread: chat.unread + 1 }
              : chat
          ));
        }, 3000 + Math.random() * 3000);
      }
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const addEmoji = (emoji) => {
    setNewMessage(prev => prev + emoji);
  };

  const addReaction = (messageId, emoji) => {
    setMessages(prev => ({
      ...prev,
      [selectedChat]: prev[selectedChat].map(msg => 
        msg.id === messageId 
          ? {
              ...msg,
              reactions: {
                ...msg.reactions,
                [emoji]: (msg.reactions?.[emoji] || 0) + 1
              }
            }
          : msg
      )
    }));
  };

  const replyToMessage = (message) => {
    setReplyingTo(message);
    setShowMessageMenu(false);
  };

  const deleteMessage = (messageId) => {
    setMessages(prev => ({
      ...prev,
      [selectedChat]: prev[selectedChat].filter(msg => msg.id !== messageId)
    }));
    setShowMessageMenu(false);
  };

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getSelectedChat = () => chats.find(chat => chat.id === selectedChat);

  const renderIcon = (type) => {
    const iconStyles = {
      fontSize: '20px',
      color: '#8696a0'
    };

    switch(type) {
      case 'menu': return <span style={iconStyles}>☰</span>;
      case 'search': return <span style={{...iconStyles, fontSize: '18px'}}>🔍</span>;
      case 'more': return <span style={iconStyles}>⋮</span>;
      case 'phone': return <span style={iconStyles}>📞</span>;
      case 'video': return <span style={iconStyles}>📹</span>;
      case 'attach': return <span style={iconStyles}>📎</span>;
      case 'emoji': return <span style={{fontSize: '20px'}}>😊</span>;
      case 'send': return <span style={{fontSize: '16px', color: '#ffffff'}}>➤</span>;
      case 'mic': return <span style={{...iconStyles, color: '#00a884'}}>🎤</span>;
      case 'back': return <span style={{fontSize: '20px', color: '#ffffff'}}>←</span>;
      default: return <span style={iconStyles}>•</span>;
    }
  };

  const renderSidebar = () => {
    return (
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="user-info">
            <div className="user-avatar">
              <img src="https://i.pravatar.cc/150?img=5" alt="Your Avatar" />
            </div>
            <div className="user-details">
              <h2>WhatsApp</h2>
            </div>
          </div>
          <div className="header-actions">
            <button className="action-btn" title="New chat">{renderIcon('menu')}</button>
            <button className="action-btn" title="More options" onClick={() => setCurrentView('settings')}>
              {renderIcon('more')}
            </button>
          </div>
        </div>

        <div className="sidebar-nav">
          <button 
            className={`nav-btn ${currentView === 'chats' ? 'active' : ''}`}
            onClick={() => setCurrentView('chats')}
          >
            <span className="nav-icon">💬</span>
            <span>Chats</span>
          </button>
          <button 
            className={`nav-btn ${currentView === 'status' ? 'active' : ''}`}
            onClick={() => setCurrentView('status')}
          >
            <span className="nav-icon">⭕</span>
            <span>Status</span>
          </button>
          <button 
            className={`nav-btn ${currentView === 'calls' ? 'active' : ''}`}
            onClick={() => setCurrentView('calls')}
          >
            <span className="nav-icon">📞</span>
            <span>Calls</span>
          </button>
        </div>

        {currentView === 'chats' && (
          <>
            <div className="search-container">
              <div className="search-box">
                {renderIcon('search')}
                <input
                  type="text"
                  placeholder="Search or start new chat"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="chat-list">
              {filteredChats.map(chat => (
                <div 
                  key={chat.id} 
                  className={`chat-item ${selectedChat === chat.id ? 'active' : ''}`}
                  onClick={() => setSelectedChat(chat.id)}
                >
                  <div className="chat-avatar">
                    <img src={chat.avatar} alt={chat.name} />
                    {chat.online && <div className="online-indicator"></div>}
                  </div>
                  <div className="chat-info">
                    <div className="chat-header">
                      <div className="chat-name">
                        {chat.name}
                        {chat.type === 'group' && <span className="group-badge">GROUP</span>}
                      </div>
                      <div className="chat-time">{chat.time}</div>
                    </div>
                    <div className="chat-preview">
                      <div className="chat-last-message">
                        {typingUsers.has(chat.id) ? (
                          <span className="typing-indicator">typing...</span>
                        ) : (
                          chat.lastMessage
                        )}
                      </div>
                      {chat.unread > 0 && (
                        <div className="unread-badge">{chat.unread}</div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {currentView === 'status' && (
          <div className="status-list">
            {statusUpdates.map(status => (
              <div key={status.id} className={`status-item ${status.isOwn ? 'own-status' : ''}`}>
                <div className={`status-avatar ${!status.viewed && !status.isOwn ? 'unviewed' : ''}`}>
                  <img src={status.avatar} alt={status.name} />
                  {!status.isOwn && <div className="status-ring"></div>}
                </div>
                <div className="status-info">
                  <div className="status-name">{status.name}</div>
                  <div className="status-time">{status.time}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {currentView === 'calls' && (
          <div className="calls-list">
            {callHistory.map(call => (
              <div key={call.id} className="call-item">
                <div className="call-avatar">
                  <img src={call.avatar} alt={call.name} />
                </div>
                <div className="call-info">
                  <div className="call-name">{call.name}</div>
                  <div className="call-details">
                    <span className={`call-icon ${call.direction} ${call.missed ? 'missed' : ''}`}>
                      {call.type === 'video' ? '📹' : '📞'}
                    </span>
                    <span className="call-time">{call.time}</span>
                    {call.duration && <span className="call-duration"> • {call.duration}</span>}
                  </div>
                </div>
                <div className="call-actions">
                  <button className="call-btn voice" title="Voice call">{renderIcon('phone')}</button>
                  <button className="call-btn video" title="Video call">{renderIcon('video')}</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {currentView === 'settings' && (
          <div className="settings-list">
            <div className="settings-item" onClick={() => setCurrentView('profile')}>
              <span className="settings-icon">👤</span>
              <span>Profile</span>
              <span className="settings-arrow">›</span>
            </div>
            <div className="settings-item">
              <span className="settings-icon">🔒</span>
              <span>Privacy</span>
              <span className="settings-arrow">›</span>
            </div>
            <div className="settings-item">
              <span className="settings-icon">💬</span>
              <span>Chats</span>
              <span className="settings-arrow">›</span>
            </div>
            <div className="settings-item">
              <span className="settings-icon">🔔</span>
              <span>Notifications</span>
              <span className="settings-arrow">›</span>
            </div>
            <div className="settings-item">
              <span className="settings-icon">💾</span>
              <span>Storage and data</span>
              <span className="settings-arrow">›</span>
            </div>
            <div className="settings-item">
              <span className="settings-icon">❓</span>
              <span>Help</span>
              <span className="settings-arrow">›</span>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderMessage = (message) => {
    const selectedChatData = getSelectedChat();
    
    return (
      <div 
        key={message.id} 
        className={`message ${message.sender === 'me' ? 'sent' : 'received'} ${message.sender === 'other' ? 'other-member' : ''}`}
        onClick={(e) => {
          if (e.detail === 2) { // Double click
            setSelectedMessage(message);
            setShowMessageMenu(true);
          }
        }}
      >
        {selectedChatData?.type === 'group' && message.sender !== 'me' && (
          <div className="message-sender">
            {message.senderName || selectedChatData.name}
          </div>
        )}
        
        {message.replyTo && (
          <div className="reply-preview">
            <div className="reply-border"></div>
            <div className="reply-content">
              <div className="reply-sender">
                {message.replyTo.sender === 'me' ? 'You' : selectedChatData?.name}
              </div>
              <div className="reply-text">{message.replyTo.text}</div>
            </div>
          </div>
        )}

        <div className="message-content">
          {message.type === 'text' && (
            <span className="message-text">{message.text}</span>
          )}
          
          {message.type === 'voice' && (
            <div className="voice-message">
              <button className="voice-play-btn">▶</button>
              <div className="voice-waveform">
                <div className="voice-waves"></div>
              </div>
              <span className="voice-duration">{message.duration}</span>
            </div>
          )}
          
          {message.type === 'image' && (
            <div className="image-message">
              <img 
                src={message.imageUrl} 
                alt="Shared image" 
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentNode.innerHTML = '<div style="padding: 20px; text-align: center; color: #8696a0;">📷 Image not available</div>';
                }}
                onLoad={(e) => {
                  e.target.style.opacity = '1';
                }}
                style={{ opacity: '0', transition: 'opacity 0.3s ease' }}
              />
              {message.text && <div className="image-caption">{message.text}</div>}
            </div>
          )}
          
          {message.type === 'document' && (
            <div className="document-message">
              <div className="document-icon">📄</div>
              <div className="document-info">
                <div className="document-name">{message.fileName}</div>
                <div className="document-size">{message.fileSize}</div>
              </div>
              <button className="document-download">⬇</button>
            </div>
          )}

          <div className="message-meta">
            <span className="message-time">{message.time}</span>
            {message.sender === 'me' && (
              <span className={`message-status ${message.status}`}>
                {message.status === 'sending' && '⏳'}
                {message.status === 'sent' && '✓'}
                {message.status === 'delivered' && '✓✓'}
                {message.status === 'read' && '✓✓'}
              </span>
            )}
          </div>

          {message.reactions && Object.keys(message.reactions).length > 0 && (
            <div className="message-reactions">
              {Object.entries(message.reactions).map(([emoji, count]) => (
                <button
                  key={emoji}
                  className="reaction-btn"
                  onClick={() => addReaction(message.id, emoji)}
                >
                  {emoji} {count}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderChatArea = () => {
    const selectedChatData = getSelectedChat();

    if (currentView === 'profile') {
      return (
        <div className="profile-area">
          <div className="profile-header">
            <button className="back-btn" onClick={() => setCurrentView('settings')}>
              {renderIcon('back')}
            </button>
            <h3>Profile</h3>
          </div>
          <div className="profile-content">
            <div className="profile-photo">
              <div className="profile-avatar">
                <img src="https://i.pravatar.cc/300?img=5" alt="Your Profile" />
              </div>
              <button className="change-photo-btn">📷</button>
            </div>
            <div className="profile-info">
              <div className="info-item">
                <label>Name</label>
                <input type="text" defaultValue="Your Name" />
                <span className="edit-icon">✏️</span>
              </div>
              <div className="info-item">
                <label>About</label>
                <input type="text" defaultValue="Hey there! I am using WhatsApp." />
                <span className="edit-icon">✏️</span>
              </div>
              <div className="info-item">
                <label>Phone</label>
                <span>+1 (555) 123-4567</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (!selectedChat) {
      return (
        <div className="no-chat-selected">
          <div className="welcome-content">
            <div className="welcome-logo">
              <div className="whatsapp-logo">
                <svg width="120" height="120" viewBox="0 0 120 120">
                  <circle cx="60" cy="60" r="60" fill="#25D366"/>
                  <path d="M80.5 40.5c-5.5-5.5-12.8-8.5-20.5-8.5-16 0-29 13-29 29 0 5.1 1.3 10.1 3.8 14.5L32 88l12.8-3.4c4.3 2.4 9.1 3.6 14 3.6 16 0 29-13 29-29 0-7.7-3-15-8.3-20.5zM60 83c-4.3 0-8.5-1.2-12.2-3.4l-.9-.5-8.8 2.3 2.4-8.6-.5-.9c-2.4-3.8-3.7-8.2-3.7-12.7 0-13.2 10.7-23.9 23.9-23.9 6.4 0 12.4 2.5 16.9 7s7 10.5 7 16.9c-.1 13.1-10.8 23.8-24.1 23.8z" fill="white"/>
                  <path d="M70.2 66.2c-.7-.4-4.3-2.1-5-2.3-.7-.3-1.2-.4-1.7.4-.5.7-1.9 2.3-2.3 2.8-.4.5-.8.6-1.5.2-.7-.4-2.9-1.1-5.5-3.4-2-1.8-3.4-4.1-3.8-4.8-.4-.7 0-1.1.3-1.4.3-.3.7-.8 1-1.2.3-.4.4-.7.6-1.2.2-.5.1-.9-.1-1.3-.2-.4-1.7-4.1-2.3-5.6-.6-1.5-1.2-1.3-1.7-1.3-.4 0-.9 0-1.4 0-.5 0-1.3.2-2 .9-.7.7-2.7 2.6-2.7 6.4s2.8 7.4 3.2 7.9c.4.5 6.8 10.4 16.5 14.6 2.3 1 4.1 1.6 5.5 2 2.3.7 4.4.6 6.1.4 1.9-.3 5.9-2.4 6.7-4.7.8-2.3.8-4.3.6-4.7-.2-.4-.7-.6-1.4-1z" fill="white"/>
                </svg>
              </div>
            </div>
            <h3>WhatsApp Web</h3>
            <p>Send and receive messages without keeping your phone online.</p>
            <p>Use WhatsApp on up to 4 linked devices and 1 phone at the same time.</p>
          </div>
        </div>
      );
    }

    return (
      <>
        <div className="chat-header">
          <div className="contact-info" onClick={() => setCurrentView('contact-info')}>
            <div className="contact-avatar">
              <img src={selectedChatData?.avatar} alt={selectedChatData?.name} />
              {selectedChatData?.online && <div className="online-indicator"></div>}
            </div>
            <div className="contact-details">
              <div className="contact-name">{selectedChatData?.name}</div>
              <div className="contact-status">
                {typingUsers.has(selectedChat) ? (
                  <span className="typing-indicator">typing...</span>
                ) : selectedChatData?.type === 'group' 
                  ? `${selectedChatData.members.length} members`
                  : selectedChatData?.online ? 'online' : selectedChatData?.lastSeen
                }
              </div>
            </div>
          </div>
          <div className="chat-actions">
            <button className="action-btn" title="Voice call">{renderIcon('phone')}</button>
            <button className="action-btn" title="Video call">{renderIcon('video')}</button>
            <button className="action-btn" title="Search">{renderIcon('search')}</button>
            <button className="action-btn" title="More">{renderIcon('more')}</button>
          </div>
        </div>

        <div className="messages-container">
          <div className="messages-wrapper">
            {(messages[selectedChat] || []).map(renderMessage)}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {replyingTo && (
          <div className="reply-bar">
            <div className="reply-preview">
              <div className="reply-border"></div>
              <div className="reply-content">
                <div className="reply-sender">
                  {replyingTo.sender === 'me' ? 'You' : selectedChatData?.name}
                </div>
                <div className="reply-text">{replyingTo.text}</div>
              </div>
            </div>
            <button className="reply-close" onClick={() => setReplyingTo(null)}>✕</button>
          </div>
        )}

        <div className="message-input-container">
          <div className="message-input-wrapper">
            <div className="input-actions-left">
              <button 
                className="action-btn emoji-btn"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              >
                {renderIcon('emoji')}
              </button>
              <button 
                className="action-btn attach-btn"
                onClick={() => setShowAttachMenu(!showAttachMenu)}
              >
                {renderIcon('attach')}
              </button>
            </div>

            <div className="message-input-area">
              <textarea
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type a message"
                className="message-input"
                rows="1"
              />
            </div>

            <div className="input-actions-right">
              {newMessage.trim() ? (
                <button onClick={sendMessage} className="send-button">
                  {renderIcon('send')}
                </button>
              ) : (
                <button 
                  className="action-btn voice-btn"
                  onMouseDown={() => setIsRecording(true)}
                  onMouseUp={() => setIsRecording(false)}
                  title="Hold to record"
                >
                  {renderIcon('mic')}
                </button>
              )}
            </div>
          </div>

          {showEmojiPicker && (
            <div className="emoji-picker">
              <div className="emoji-header">
                <div className="emoji-categories">
                  <button className="emoji-category active">😊</button>
                  <button className="emoji-category">🌟</button>
                  <button className="emoji-category">🍕</button>
                  <button className="emoji-category">⚽</button>
                </div>
              </div>
              <div className="emoji-grid">
                {emojis.map((emoji, index) => (
                  <button
                    key={index}
                    className="emoji-btn"
                    onClick={() => addEmoji(emoji)}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showAttachMenu && (
            <div className="attach-menu">
              <div className="attach-option photo">
                <div className="attach-icon-wrapper" style={{backgroundColor: '#BF59CF'}}>
                  <span className="attach-icon">📷</span>
                </div>
                <span>Camera</span>
              </div>
              <div className="attach-option">
                <div className="attach-icon-wrapper" style={{backgroundColor: '#7C4DFF'}}>
                  <span className="attach-icon">🖼️</span>
                </div>
                <span>Photos & Videos</span>
              </div>
              <div className="attach-option">
                <div className="attach-icon-wrapper" style={{backgroundColor: '#5AA469'}}>
                  <span className="attach-icon">📄</span>
                </div>
                <span>Document</span>
              </div>
              <div className="attach-option">
                <div className="attach-icon-wrapper" style={{backgroundColor: '#F3A033'}}>
                  <span className="attach-icon">👤</span>
                </div>
                <span>Contact</span>
              </div>
              <div className="attach-option">
                <div className="attach-icon-wrapper" style={{backgroundColor: '#1DA1F2'}}>
                  <span className="attach-icon">📍</span>
                </div>
                <span>Location</span>
              </div>
            </div>
          )}
        </div>
      </>
    );
  };

  return (
    <div className="whatsapp-container">
      {renderSidebar()}
      <div className="chat-area">
        {renderChatArea()}
      </div>
      
      {showMessageMenu && selectedMessage && (
        <div className="message-menu-overlay" onClick={() => setShowMessageMenu(false)}>
          <div className="message-menu">
            <button onClick={() => replyToMessage(selectedMessage)}>Reply</button>
            <button onClick={() => addReaction(selectedMessage.id, '❤️')}>React</button>
            <button onClick={() => {}}>Forward</button>
            <button onClick={() => {}}>Copy</button>
            <button onClick={() => deleteMessage(selectedMessage.id)}>Delete</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;