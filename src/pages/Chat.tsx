import { useState } from 'react';
import { Icon } from '../components/ui';
import { cn } from '../utils/cn';

interface ChatGroup {
  id: string;
  name: string;
  initial: string;
  bgColor: string;
  textColor: string;
  lastMessage: string;
  lastMessageBy: string;
  lastMessageTime: string;
}

interface Message {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  time: string;
  isOwn: boolean;
}

const chatGroups: ChatGroup[] = [
  {
    id: '1',
    name: 'Programs Team',
    initial: 'P',
    bgColor: 'bg-blue-100',
    textColor: 'text-primary',
    lastMessage: 'David: Uploaded the photos.',
    lastMessageBy: 'David',
    lastMessageTime: '10:42 AM',
  },
  {
    id: '2',
    name: 'Finance Dept',
    initial: 'F',
    bgColor: 'bg-green-100',
    textColor: 'text-green-700',
    lastMessage: 'Alice: Budget is approved.',
    lastMessageBy: 'Alice',
    lastMessageTime: '9:15 AM',
  },
];

const messages: Message[] = [
  {
    id: '1',
    sender: 'David',
    avatar: 'https://ui-avatars.com/api/?name=David+K',
    content: 'Has everyone uploaded the field evidence for the CHI project?',
    time: '10:30 AM',
    isOwn: false,
  },
  {
    id: '2',
    sender: 'You',
    avatar: 'https://ui-avatars.com/api/?name=John+Doe&background=0D8ABC&color=fff',
    content: 'Yes, I just finished uploading them to the system.',
    time: '10:32 AM',
    isOwn: true,
  },
];

export function Chat() {
  const [selectedGroup, setSelectedGroup] = useState(chatGroups[0]);
  const [newMessage, setNewMessage] = useState('');

  return (
    <div className="flex h-[calc(100vh-160px)] bg-white dark:bg-dark-surface rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm overflow-hidden">
      {/* Sidebar */}
      <div className="w-80 border-r border-slate-200 dark:border-slate-700 flex flex-col bg-slate-50 dark:bg-dark-surface">
        <div className="p-4 border-b border-slate-200 dark:border-slate-700">
          <input
            type="text"
            placeholder="Search people or groups..."
            className="w-full rounded-lg border-slate-300 dark:border-slate-600 h-9 text-sm px-3"
          />
        </div>
        <div className="flex-1 overflow-y-auto">
          <div className="p-2 space-y-1">
            <p className="px-3 py-2 text-xs font-bold text-slate-400 uppercase">Groups</p>
            {chatGroups.map((group) => (
              <div
                key={group.id}
                onClick={() => setSelectedGroup(group)}
                className={cn(
                  'flex items-center gap-3 px-3 py-2 rounded-lg cursor-pointer transition-colors',
                  selectedGroup.id === group.id
                    ? 'bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600'
                    : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                )}
              >
                <div className={cn('w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs', group.bgColor, group.textColor)}>
                  {group.initial}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <p className="text-sm font-bold truncate">{group.name}</p>
                    <span className="text-xs text-slate-400">{group.lastMessageTime}</span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{group.lastMessage}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col bg-white dark:bg-dark-surface">
        <div className="h-16 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className={cn('w-10 h-10 rounded-full flex items-center justify-center font-bold', selectedGroup.bgColor, selectedGroup.textColor)}>
              {selectedGroup.initial}
            </div>
            <div>
              <p className="font-bold text-slate-900 dark:text-white">{selectedGroup.name}</p>
              <p className="text-xs text-slate-500">5 Members • David, Sarah, John...</p>
            </div>
          </div>
          <button className="text-slate-400 hover:text-slate-600">
            <Icon name="more_vert" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50 dark:bg-dark-bg/50">
          {messages.map((message) => (
            <div key={message.id} className={cn('flex items-start gap-3', message.isOwn && 'flex-row-reverse')}>
              <img src={message.avatar} className="w-8 h-8 rounded-full mt-1" alt={message.sender} />
              <div>
                <div className={cn(
                  'p-3 shadow-sm max-w-md',
                  message.isOwn
                    ? 'bg-primary text-white rounded-l-xl rounded-br-xl'
                    : 'bg-white dark:bg-dark-surface border border-slate-200 dark:border-slate-700 rounded-r-xl rounded-bl-xl'
                )}>
                  <p className="text-sm">{message.content}</p>
                </div>
                <p className={cn('text-xs text-slate-400 mt-1', message.isOwn ? 'mr-1 text-right' : 'ml-1')}>
                  {message.sender} • {message.time}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex gap-3 bg-white dark:bg-dark-surface">
          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full">
            <Icon name="attach_file" />
          </button>
          <input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 rounded-full border-slate-300 dark:border-slate-600 dark:bg-dark-bg h-10 px-4 focus:ring-2 focus:ring-primary"
          />
          <button className="p-2 bg-primary text-white rounded-full hover:bg-primary-hover shadow-lg shadow-primary/30">
            <Icon name="send" />
          </button>
        </div>
      </div>
    </div>
  );
}

