import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import DashboardLayout from '../components/DashboardLayout';
import { format } from 'date-fns';

const Messages = () => {
  const { user } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [typing, setTyping] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadConversations();
    // Simulate real-time updates
    const interval = setInterval(() => {
      if (selectedConversation) {
        loadMessages(selectedConversation.id);
      }
    }, 5000);
    
    return () => clearInterval(interval);
  }, [selectedConversation]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadConversations = () => {
    // Mock conversations data
    const mockConversations = [
      {
        id: 1,
        participantId: 101,
        participantName: "John Smith",
        participantRole: "jobseeker",
        participantAvatar: "https://i.pravatar.cc/150?img=1",
        lastMessage: "Thank you for the opportunity! I'm very interested in the Senior Developer position.",
        lastMessageTime: "2024-01-15T14:30:00Z",
        unreadCount: 2,
        status: "online",
        jobTitle: "Senior React Developer",
        company: "TechCorp"
      },
      {
        id: 2,
        participantId: 102,
        participantName: "Sarah Johnson",
        participantRole: "jobseeker",
        participantAvatar: "https://i.pravatar.cc/150?img=2",
        lastMessage: "When can we schedule the interview?",
        lastMessageTime: "2024-01-14T09:15:00Z",
        unreadCount: 0,
        status: "offline",
        jobTitle: "Frontend Developer",
        company: "WebSolutions"
      },
      {
        id: 3,
        participantId: 103,
        participantName: "Michael Chen",
        participantRole: "jobseeker",
        participantAvatar: "https://i.pravatar.cc/150?img=3",
        lastMessage: "I've attached my portfolio for your review.",
        lastMessageTime: "2024-01-13T16:45:00Z",
        unreadCount: 1,
        status: "online",
        jobTitle: "Backend Engineer",
        company: "DataFlow"
      },
      {
        id: 4,
        participantId: 201,
        participantName: "Tech Corp HR",
        participantRole: "company",
        participantAvatar: "https://i.pravatar.cc/150?img=7",
        lastMessage: "Your application has been received. We'll review it shortly.",
        lastMessageTime: "2024-01-12T11:20:00Z",
        unreadCount: 0,
        status: "online",
        jobTitle: "Senior Developer Position",
        company: "Tech Corp"
      },
      {
        id: 5,
        participantId: 202,
        participantName: "StartupHub Recruiter",
        participantRole: "company",
        participantAvatar: "https://i.pravatar.cc/150?img=8",
        lastMessage: "Are you available for a quick call tomorrow?",
        lastMessageTime: "2024-01-11T10:00:00Z",
        unreadCount: 3,
        status: "offline",
        jobTitle: "Full Stack Position",
        company: "StartupHub"
      }
    ];

    setConversations(mockConversations);
    setLoading(false);
    
    // Auto-select first conversation
    if (mockConversations.length > 0 && !selectedConversation) {
      setSelectedConversation(mockConversations[0]);
      loadMessages(mockConversations[0].id);
    }
  };

  const loadMessages = (conversationId) => {
    // Mock messages for each conversation
    const messagesMap = {
      1: [
        {
          id: 1,
          senderId: 101,
          senderName: "John Smith",
          text: "Hello! I'm very interested in the Senior Developer position at your company.",
          timestamp: "2024-01-15T10:00:00Z",
          type: "text",
          status: "read"
        },
        {
          id: 2,
          senderId: user?.id,
          senderName: user?.name,
          text: "Hi John! Thank you for your interest. Can you tell me more about your experience with React?",
          timestamp: "2024-01-15T10:05:00Z",
          type: "text",
          status: "read"
        },
        {
          id: 3,
          senderId: 101,
          senderName: "John Smith",
          text: "I have 5+ years of experience with React, including building large-scale applications. I've also worked with Redux and React Hooks extensively.",
          timestamp: "2024-01-15T10:10:00Z",
          type: "text",
          status: "read"
        },
        {
          id: 4,
          senderId: user?.id,
          senderName: user?.name,
          text: "That sounds great! Would you be available for an interview this week?",
          timestamp: "2024-01-15T14:30:00Z",
          type: "text",
          status: "delivered"
        },
        {
          id: 5,
          senderId: 101,
          senderName: "John Smith",
          text: "Thank you for the opportunity! I'm very interested in the Senior Developer position.",
          timestamp: "2024-01-15T14:30:00Z",
          type: "text",
          status: "read"
        }
      ],
      2: [
        {
          id: 1,
          senderId: 102,
          senderName: "Sarah Johnson",
          text: "Hi! I'm applying for the Frontend Developer position. Here's my portfolio link: https://sarah.dev",
          timestamp: "2024-01-14T09:00:00Z",
          type: "text",
          status: "read"
        },
        {
          id: 2,
          senderId: user?.id,
          senderName: user?.name,
          text: "Thanks Sarah! Your portfolio looks impressive. When can we schedule the interview?",
          timestamp: "2024-01-14T09:15:00Z",
          type: "text",
          status: "read"
        }
      ],
      3: [
        {
          id: 1,
          senderId: 103,
          senderName: "Michael Chen",
          text: "Hello team! I've attached my resume and portfolio for the Backend Engineer role.",
          timestamp: "2024-01-13T16:45:00Z",
          type: "file",
          fileName: "michael_chen_resume.pdf",
          fileUrl: "/resumes/michael_chen.pdf",
          status: "read"
        }
      ]
    };

    const convMessages = messagesMap[conversationId] || [];
    setMessages(convMessages);
    
    // Mark conversation as read
    if (conversationId === selectedConversation?.id) {
      setConversations(prev =>
        prev.map(conv =>
          conv.id === conversationId
            ? { ...conv, unreadCount: 0 }
            : conv
        )
      );
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() && !fileInputRef.current?.files[0]) return;

    const message = {
      id: Date.now(),
      senderId: user?.id,
      senderName: user?.name,
      text: newMessage,
      timestamp: new Date().toISOString(),
      type: "text",
      status: "sent"
    };

    setMessages([...messages, message]);
    setNewMessage('');
    
    // Update last message in conversation
    setConversations(prev =>
      prev.map(conv =>
        conv.id === selectedConversation?.id
          ? { ...conv, lastMessage: newMessage, lastMessageTime: new Date().toISOString() }
          : conv
      )
    );

    // Simulate reply after 2 seconds
    setTimeout(() => {
      const reply = {
        id: Date.now() + 1,
        senderId: selectedConversation.participantId,
        senderName: selectedConversation.participantName,
        text: "Thanks for your message! I'll get back to you shortly.",
        timestamp: new Date().toISOString(),
        type: "text",
        status: "read"
      };
      setMessages(prev => [...prev, reply]);
    }, 2000);
  };

  const handleFileUpload = () => {
    const file = fileInputRef.current?.files[0];
    if (file) {
      const fileMessage = {
        id: Date.now(),
        senderId: user?.id,
        senderName: user?.name,
        text: `Sent file: ${file.name}`,
        fileName: file.name,
        fileSize: file.size,
        timestamp: new Date().toISOString(),
        type: "file",
        status: "sent"
      };
      setMessages([...messages, fileMessage]);
      fileInputRef.current.value = '';
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const formatMessageTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffHours = (now - date) / (1000 * 60 * 60);
    
    if (diffHours < 24) {
      return format(date, 'h:mm a');
    } else {
      return format(date, 'MMM d, h:mm a');
    }
  };

  const getMessageStatusIcon = (status) => {
    switch (status) {
      case 'sent': return '✓';
      case 'delivered': return '✓✓';
      case 'read': return <span style={{ color: '#4CAF50' }}>✓✓</span>;
      default: return '✓';
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.participantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.jobTitle.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="messages-container">
        {/* Sidebar - Conversations List */}
        <div className="conversations-sidebar">
          <div className="sidebar-header">
            <h2>Messages</h2>
            <div className="search-box">
              <input
                type="text"
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="search-icon">🔍</span>
            </div>
          </div>

          <div className="conversations-list">
            {loading ? (
              <div className="loading-spinner">Loading...</div>
            ) : filteredConversations.length === 0 ? (
              <div className="no-conversations">
                <span className="no-data-icon">💬</span>
                <p>No conversations found</p>
              </div>
            ) : (
              filteredConversations.map(conv => (
                <div
                  key={conv.id}
                  className={`conversation-item ${selectedConversation?.id === conv.id ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedConversation(conv);
                    loadMessages(conv.id);
                  }}
                >
                  <div className="conversation-avatar">
                    <img src={conv.participantAvatar} alt={conv.participantName} />
                    <span className={`online-status ${conv.status}`}></span>
                  </div>
                  <div className="conversation-info">
                    <div className="conversation-header">
                      <span className="participant-name">{conv.participantName}</span>
                      <span className="message-time">
                        {format(new Date(conv.lastMessageTime), 'MMM d')}
                      </span>
                    </div>
                    <div className="conversation-preview">
                      <span className="last-message">{conv.lastMessage}</span>
                      {conv.unreadCount > 0 && (
                        <span className="unread-badge">{conv.unreadCount}</span>
                      )}
                    </div>
                    <div className="job-context">
                      <span className="job-title">{conv.jobTitle}</span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Main Chat Area */}
        {selectedConversation ? (
          <div className="chat-area">
            {/* Chat Header */}
            <div className="chat-header">
              <div className="chat-participant">
                <img
                  src={selectedConversation.participantAvatar}
                  alt={selectedConversation.participantName}
                  className="participant-avatar"
                />
                <div className="participant-info">
                  <h3>{selectedConversation.participantName}</h3>
                  <div className="participant-details">
                    <span className={`online-status-dot ${selectedConversation.status}`}></span>
                    <span className="participant-role">
                      {selectedConversation.participantRole === 'jobseeker' ? 'Job Seeker' : 'Recruiter'}
                    </span>
                    <span className="job-context-badge">{selectedConversation.jobTitle}</span>
                  </div>
                </div>
              </div>
              <div className="chat-actions">
                <button className="action-btn" title="Video Call">📹</button>
                <button className="action-btn" title="Voice Call">📞</button>
                <button className="action-btn" title="More Options">⋮</button>
              </div>
            </div>

            {/* Messages Area */}
            <div className="messages-area">
              {messages.map((message, index) => (
                <div
                  key={message.id}
                  className={`message ${message.senderId === user?.id ? 'sent' : 'received'}`}
                >
                  {message.senderId !== user?.id && (
                    <img
                      src={selectedConversation.participantAvatar}
                      alt={message.senderName}
                      className="message-avatar"
                    />
                  )}
                  <div className="message-content">
                    {message.type === 'file' ? (
                      <div className="file-message">
                        <span className="file-icon">📎</span>
                        <a href={message.fileUrl} download className="file-link">
                          {message.fileName}
                        </a>
                        {message.fileSize && (
                          <span className="file-size">
                            ({(message.fileSize / 1024).toFixed(2)} KB)
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="message-text">{message.text}</div>
                    )}
                    <div className="message-meta">
                      <span className="message-time">
                        {formatMessageTime(message.timestamp)}
                      </span>
                      {message.senderId === user?.id && (
                        <span className="message-status">
                          {getMessageStatusIcon(message.status)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
              
              {typing && (
                <div className="typing-indicator">
                  <span>{selectedConversation.participantName} is typing...</span>
                </div>
              )}
            </div>

            {/* Message Input Area */}
            <div className="message-input-area">
              <div className="input-tools">
                <button className="tool-btn" title="Attach File" onClick={() => fileInputRef.current?.click()}>
                  📎
                </button>
                <button className="tool-btn" title="Emoji">😊</button>
                <button className="tool-btn" title="Schedule Meeting">📅</button>
              </div>
              <div className="input-wrapper">
                <input
                  type="text"
                  placeholder="Type your message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                />
                <input
                  type="file"
                  ref={fileInputRef}
                  style={{ display: 'none' }}
                  onChange={handleFileUpload}
                />
                <button className="send-btn" onClick={sendMessage}>
                  Send
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="no-conversation-selected">
            <span className="empty-chat-icon">💬</span>
            <h3>Select a conversation to start messaging</h3>
            <p>Choose a conversation from the sidebar to view messages</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .messages-container {
          display: flex;
          height: calc(100vh - 120px);
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        /* Sidebar Styles */
        .conversations-sidebar {
          width: 320px;
          border-right: 1px solid #e0e0e0;
          display: flex;
          flex-direction: column;
          background: #fafafa;
        }

        .sidebar-header {
          padding: 20px;
          border-bottom: 1px solid #e0e0e0;
          background: white;
        }

        .sidebar-header h2 {
          margin: 0 0 15px 0;
          font-size: 20px;
          color: #333;
        }

        .search-box {
          position: relative;
        }

        .search-box input {
          width: 100%;
          padding: 10px 35px 10px 15px;
          border: 1px solid #e0e0e0;
          border-radius: 8px;
          font-size: 14px;
        }

        .search-icon {
          position: absolute;
          right: 12px;
          top: 50%;
          transform: translateY(-50%);
          color: #999;
        }

        .conversations-list {
          flex: 1;
          overflow-y: auto;
        }

        .conversation-item {
          display: flex;
          padding: 15px 20px;
          cursor: pointer;
          transition: background 0.2s;
          border-bottom: 1px solid #f0f0f0;
        }

        .conversation-item:hover {
          background: #f5f5f5;
        }

        .conversation-item.active {
          background: #e3f2fd;
        }

        .conversation-avatar {
          position: relative;
          margin-right: 12px;
        }

        .conversation-avatar img {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          object-fit: cover;
        }

        .online-status {
          position: absolute;
          bottom: 2px;
          right: 2px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          border: 2px solid white;
        }

        .online-status.online {
          background: #4CAF50;
        }

        .online-status.offline {
          background: #9e9e9e;
        }

        .conversation-info {
          flex: 1;
        }

        .conversation-header {
          display: flex;
          justify-content: space-between;
          margin-bottom: 5px;
        }

        .participant-name {
          font-weight: 500;
          color: #333;
        }

        .message-time {
          font-size: 11px;
          color: #999;
        }

        .conversation-preview {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 5px;
        }

        .last-message {
          font-size: 13px;
          color: #666;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 180px;
        }

        .unread-badge {
          background: #2196F3;
          color: white;
          border-radius: 10px;
          padding: 2px 6px;
          font-size: 11px;
          font-weight: 500;
        }

        .job-context {
          margin-top: 4px;
        }

        .job-title {
          font-size: 11px;
          color: #999;
          background: #f0f0f0;
          padding: 2px 6px;
          border-radius: 4px;
        }

        /* Chat Area Styles */
        .chat-area {
          flex: 1;
          display: flex;
          flex-direction: column;
          background: white;
        }

        .chat-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 20px;
          border-bottom: 1px solid #e0e0e0;
          background: white;
        }

        .chat-participant {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .participant-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          object-fit: cover;
        }

        .participant-info h3 {
          margin: 0 0 5px 0;
          font-size: 16px;
        }

        .participant-details {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
        }

        .online-status-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .online-status-dot.online {
          background: #4CAF50;
        }

        .online-status-dot.offline {
          background: #9e9e9e;
        }

        .participant-role {
          color: #666;
        }

        .job-context-badge {
          background: #e3f2fd;
          color: #1976d2;
          padding: 2px 8px;
          border-radius: 12px;
        }

        .chat-actions {
          display: flex;
          gap: 10px;
        }

        .action-btn {
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
          padding: 5px;
        }

        .messages-area {
          flex: 1;
          overflow-y: auto;
          padding: 20px;
          background: #fafafa;
        }

        .message {
          display: flex;
          margin-bottom: 20px;
          align-items: flex-start;
        }

        .message.sent {
          justify-content: flex-end;
        }

        .message-avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          margin-right: 10px;
        }

        .message-content {
          max-width: 60%;
        }

        .message.sent .message-content {
          background: #2196F3;
          color: white;
          border-radius: 18px 18px 4px 18px;
        }

        .message.received .message-content {
          background: white;
          color: #333;
          border-radius: 18px 18px 18px 4px;
          box-shadow: 0 1px 2px rgba(0,0,0,0.1);
        }

        .message-text {
          padding: 10px 15px;
          word-wrap: break-word;
        }

        .file-message {
          padding: 10px 15px;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .file-icon {
          font-size: 20px;
        }

        .file-link {
          color: inherit;
          text-decoration: none;
          font-weight: 500;
        }

        .file-link:hover {
          text-decoration: underline;
        }

        .file-size {
          font-size: 11px;
          opacity: 0.7;
        }

        .message-meta {
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 5px;
          padding: 0 10px 8px;
          font-size: 10px;
          opacity: 0.7;
        }

        .message-status {
          font-size: 12px;
        }

        .typing-indicator {
          padding: 10px;
          font-size: 12px;
          color: #666;
          font-style: italic;
        }

        .message-input-area {
          padding: 15px 20px;
          border-top: 1px solid #e0e0e0;
          background: white;
        }

        .input-tools {
          display: flex;
          gap: 10px;
          margin-bottom: 10px;
        }

        .tool-btn {
          background: none;
          border: none;
          font-size: 20px;
          cursor: pointer;
          padding: 5px;
        }

        .input-wrapper {
          display: flex;
          gap: 10px;
        }

        .input-wrapper input {
          flex: 1;
          padding: 10px 15px;
          border: 1px solid #e0e0e0;
          border-radius: 25px;
          font-size: 14px;
        }

        .send-btn {
          padding: 10px 20px;
          background: #2196F3;
          color: white;
          border: none;
          border-radius: 25px;
          cursor: pointer;
          font-weight: 500;
        }

        .send-btn:hover {
          background: #1976d2;
        }

        .no-conversation-selected {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: #fafafa;
        }

        .empty-chat-icon {
          font-size: 64px;
          margin-bottom: 20px;
        }

        .no-conversation-selected h3 {
          margin: 0 0 10px 0;
          color: #666;
        }

        .no-conversation-selected p {
          color: #999;
        }

        .no-conversations {
          text-align: center;
          padding: 40px 20px;
        }

        .no-data-icon {
          font-size: 48px;
          display: block;
          margin-bottom: 10px;
        }

        .loading-spinner {
          text-align: center;
          padding: 40px;
          color: #666;
        }

        @media (max-width: 768px) {
          .conversations-sidebar {
            width: 80px;
          }
          
          .conversation-info {
            display: none;
          }
          
          .sidebar-header h2 {
            display: none;
          }
          
          .search-box {
            display: none;
          }
          
          .conversation-item {
            justify-content: center;
            padding: 15px 0;
          }
          
          .conversation-avatar {
            margin-right: 0;
          }
        }
      `}</style>
    </DashboardLayout>
  );
};

export default Messages;