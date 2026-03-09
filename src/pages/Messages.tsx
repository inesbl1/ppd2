import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Search,
  Phone,
  Video,
  Info,
  Image,
  Smile,
  Heart,
  Send,
  PenSquare,
  ChevronDown,
  Circle,
  FileText,
  Download,
  Check,
} from 'lucide-react';
import { conversations, messages as mockMessages, currentUser } from '@/data/mock';
import type { Message, Conversation } from '@/types';
import { cn } from '@/lib/utils';

export function Messages() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    conversations[0]
  );
  const [messageInput, setMessageInput] = useState('');
  const [messages, setMessages] = useState<Message[]>(mockMessages);
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTop = messagesContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, selectedConversation]);

  const handleSendMessage = () => {
    if (!messageInput.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      conversationId: selectedConversation?.id || '',
      sender: currentUser,
      content: messageInput,
      type: 'text',
      createdAt: new Date().toISOString(),
      read: false,
    };

    setMessages([...messages, newMessage]);
    setMessageInput('');
    inputRef.current?.focus();
  };

  const handleSendHeart = () => {
    const newMessage: Message = {
      id: Date.now().toString(),
      conversationId: selectedConversation?.id || '',
      sender: currentUser,
      content: '❤️',
      type: 'text',
      createdAt: new Date().toISOString(),
      read: false,
    };
    setMessages([...messages, newMessage]);
  };

  const conversationMessages = messages.filter(
    (m) => m.conversationId === selectedConversation?.id
  );

  const otherParticipant = selectedConversation?.participants.find(
    (p) => p.id !== currentUser.id
  );

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffDays < 7) {
      return `${diffDays}d`;
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
    }
  };

  return (
    <div className="fixed inset-0 ml-64 mt-16 flex flex-col">
      {/* Main container - full height with proper flex */}
      <div className="flex-1 flex bg-white border-l border-slate-200 overflow-hidden">
        {/* Instagram-style Sidebar */}
        <div className="w-[340px] min-w-[340px] border-r border-slate-200 flex flex-col bg-white">
          {/* Sidebar Header */}
          <div className="h-[60px] min-h-[60px] px-5 flex items-center justify-between border-b border-slate-200">
            <button className="flex items-center gap-1 font-semibold text-slate-900 hover:opacity-70 transition-opacity">
              <span>{currentUser.name}</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <PenSquare className="w-6 h-6 text-slate-900" />
            </button>
          </div>

          {/* Search */}
          <div className="p-3 min-h-[52px]">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search"
                className="pl-10 h-9 bg-slate-100 border-0 rounded-lg placeholder:text-slate-400 focus-visible:ring-0"
              />
            </div>
          </div>

          {/* Messages / Requests Tabs */}
          <div className="px-4 pb-2 flex items-center justify-between min-h-[32px]">
            <span className="font-semibold text-slate-900 text-sm">Messages</span>
            <button className="text-sm font-semibold text-slate-400 hover:text-slate-600 transition-colors">
              Requests
            </button>
          </div>

          {/* Conversations List - Scrollable */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-2 pb-4">
              {conversations.map((conversation) => {
                const otherUser = conversation.participants.find((p) => p.id !== currentUser.id);
                const isSelected = selectedConversation?.id === conversation.id;
                const hasUnread = conversation.unreadCount > 0;

                return (
                  <button
                    key={conversation.id}
                    onClick={() => setSelectedConversation(conversation)}
                    className={cn(
                      'w-full px-3 py-2 flex items-center gap-3 rounded-lg transition-colors',
                      isSelected ? 'bg-slate-100' : 'hover:bg-slate-50'
                    )}
                  >
                    {/* Avatar with online indicator */}
                    <div className="relative shrink-0">
                      <Avatar className="w-14 h-14">
                        <AvatarImage src={otherUser?.avatar} className="object-cover" />
                        <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-400 text-white text-lg font-medium">
                          {otherUser?.name?.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-[3px] border-white rounded-full" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 text-left">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-medium truncate text-slate-900">
                          {otherUser?.name}
                        </span>
                        <span className={cn(
                          'text-xs shrink-0',
                          hasUnread ? 'text-slate-900' : 'text-slate-400'
                        )}>
                          {formatTime(conversation.updatedAt)}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className={cn(
                          'text-sm truncate',
                          hasUnread ? 'text-slate-900 font-medium' : 'text-slate-400'
                        )}>
                          {conversation.lastMessage?.content}
                        </span>
                        {hasUnread && (
                          <Circle className="w-2 h-2 fill-blue-500 text-blue-500 shrink-0 ml-auto" />
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Chat Area */}
        {selectedConversation ? (
          <div className="flex-1 flex flex-col min-w-0 bg-white">
            {/* Chat Header - Fixed */}
            <div className="h-[60px] min-h-[60px] px-4 flex items-center justify-between border-b border-slate-200 bg-white">
              <button className="flex items-center gap-3 hover:opacity-70 transition-opacity">
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={otherParticipant?.avatar} className="object-cover" />
                    <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-400 text-white">
                      {otherParticipant?.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                </div>
                <div className="text-left">
                  <p className="font-semibold text-slate-900 text-sm">{otherParticipant?.name}</p>
                  <p className="text-xs text-slate-400">Active now</p>
                </div>
              </button>
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <Phone className="w-5 h-5 text-slate-900" />
                </button>
                <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <Video className="w-5 h-5 text-slate-900" />
                </button>
                <button className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <Info className="w-5 h-5 text-slate-900" />
                </button>
              </div>
            </div>

            {/* Messages Area - Scrollable */}
            <div 
              ref={messagesContainerRef}
              className="flex-1 overflow-y-auto px-4 scrollbar-thin"
            >
              <div className="py-4 space-y-1 min-h-full flex flex-col">
                {/* Profile Info at Top */}
                <div className="flex flex-col items-center py-6 mb-4">
                  <Avatar className="w-20 h-20 mb-3">
                    <AvatarImage src={otherParticipant?.avatar} className="object-cover" />
                    <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-400 text-white text-2xl font-medium">
                      {otherParticipant?.name?.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="font-semibold text-slate-900">{otherParticipant?.name}</h3>
                  <p className="text-sm text-slate-400 mt-0.5">FreelanceHub</p>
                  <button className="mt-2 px-4 py-1.5 bg-slate-100 hover:bg-slate-200 rounded-lg text-sm font-medium text-slate-900 transition-colors">
                    View Profile
                  </button>
                </div>

                {/* Messages */}
                <div className="flex-1">
                  {conversationMessages.map((message, index) => {
                    const isMe = message.sender.id === currentUser.id;
                    const showAvatar =
                      index === conversationMessages.length - 1 ||
                      conversationMessages[index + 1]?.sender.id !== message.sender.id;
                    const isLastInGroup =
                      index === conversationMessages.length - 1 ||
                      conversationMessages[index + 1]?.sender.id !== message.sender.id;
                    const isFirstInGroup =
                      index === 0 ||
                      conversationMessages[index - 1]?.sender.id !== message.sender.id;

                    const isHeartOnly = message.content === '❤️';

                    return (
                      <div
                        key={message.id}
                        className={cn(
                          'flex items-end gap-2',
                          isMe ? 'flex-row-reverse' : 'flex-row',
                          isLastInGroup ? 'mb-3' : 'mb-0.5'
                        )}
                      >
                        {!isMe && (
                          <div className="w-7 shrink-0">
                            {showAvatar && (
                              <Avatar className="w-7 h-7">
                                <AvatarImage src={message.sender.avatar} className="object-cover" />
                                <AvatarFallback className="bg-gradient-to-br from-purple-400 to-pink-400 text-white text-xs">
                                  {message.sender.name?.charAt(0)}
                                </AvatarFallback>
                              </Avatar>
                            )}
                          </div>
                        )}

                        <div className={cn('max-w-[60%] group', isMe && 'mr-0')}>
                          {message.type === 'text' ? (
                            isHeartOnly ? (
                              <span className="text-4xl">❤️</span>
                            ) : (
                              <div
                                className={cn(
                                  'px-4 py-2 text-[15px] leading-relaxed',
                                  isMe
                                    ? 'bg-blue-500 text-white'
                                    : 'bg-slate-100 text-slate-900',
                                  isFirstInGroup && isLastInGroup
                                    ? 'rounded-[22px]'
                                    : isFirstInGroup
                                    ? isMe
                                      ? 'rounded-[22px] rounded-br-md'
                                      : 'rounded-[22px] rounded-bl-md'
                                    : isLastInGroup
                                    ? isMe
                                      ? 'rounded-[22px] rounded-tr-md'
                                      : 'rounded-[22px] rounded-tl-md'
                                    : isMe
                                    ? 'rounded-[22px] rounded-r-md'
                                    : 'rounded-[22px] rounded-l-md'
                                )}
                              >
                                {message.content}
                              </div>
                            )
                          ) : message.type === 'file' ? (
                            <div
                              className={cn(
                                'px-3 py-2 rounded-[18px]',
                                isMe ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-900'
                              )}
                            >
                              {message.attachments?.map((attachment) => (
                                <div
                                  key={attachment.id}
                                  className={cn(
                                    'flex items-center gap-2 p-2 rounded-xl',
                                    isMe ? 'bg-white/20' : 'bg-white'
                                  )}
                                >
                                  <div className={cn(
                                    'w-10 h-10 rounded-lg flex items-center justify-center',
                                    isMe ? 'bg-white/30' : 'bg-slate-200'
                                  )}>
                                    <FileText className="w-5 h-5" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="font-medium text-sm truncate">{attachment.name}</p>
                                    <p className={cn('text-xs', isMe ? 'text-white/70' : 'text-slate-400')}>
                                      {(attachment.size / 1024 / 1024).toFixed(1)} MB
                                    </p>
                                  </div>
                                  <button className="p-1.5 hover:bg-white/20 rounded-full transition-colors">
                                    <Download className="w-4 h-4" />
                                  </button>
                                </div>
                              ))}
                            </div>
                          ) : null}

                          {isLastInGroup && (
                            <div className={cn(
                              'flex items-center gap-1 mt-1 text-[11px] text-slate-400',
                              isMe ? 'justify-end' : 'justify-start ml-1'
                            )}>
                              {formatTime(message.createdAt)}
                              {isMe && <Check className="w-3 h-3" />}
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* Input Area - Fixed at bottom */}
            <div className="p-3 border-t border-slate-200 bg-white">
              <div className="flex items-center gap-3 bg-slate-100 rounded-full px-4 py-2.5">
                <button className="p-1 hover:opacity-70 transition-opacity shrink-0">
                  <Smile className="w-6 h-6 text-slate-600" />
                </button>
                <input
                  ref={inputRef}
                  type="text"
                  value={messageInput}
                  onChange={(e) => setMessageInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Message..."
                  className="flex-1 bg-transparent outline-none text-slate-900 placeholder:text-slate-400 min-w-0"
                />
                {messageInput.trim() ? (
                  <button
                    onClick={handleSendMessage}
                    className="font-semibold text-blue-500 hover:text-blue-600 transition-colors shrink-0"
                  >
                    Send
                  </button>
                ) : (
                  <div className="flex items-center gap-1 shrink-0">
                    <button className="p-1 hover:opacity-70 transition-opacity">
                      <Image className="w-6 h-6 text-slate-600" />
                    </button>
                    <button
                      onClick={handleSendHeart}
                      className="p-1 hover:opacity-70 transition-opacity"
                    >
                      <Heart className="w-6 h-6 text-slate-600" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* Empty State */
          <div className="flex-1 flex flex-col items-center justify-center bg-white">
            <div className="w-24 h-24 border-[3px] border-slate-900 rounded-full flex items-center justify-center mb-4">
              <Send className="w-10 h-10 text-slate-900 -rotate-45" />
            </div>
            <h2 className="text-xl font-medium text-slate-900">Your Messages</h2>
            <p className="text-slate-400 mt-1">Send private messages to a friend or group</p>
            <Button className="mt-5 bg-blue-500 hover:bg-blue-600 rounded-lg px-4">
              Send Message
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
