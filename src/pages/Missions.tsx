import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Search,
  Filter,
  Plus,
  MoreHorizontal,
  Calendar,
  MessageSquare,
  Paperclip,
} from 'lucide-react';
import { missions, tasks } from '@/data/mock';
import type { Mission } from '@/types';

const columns = [
  { id: 'todo', title: 'To Do', color: 'bg-slate-100' },
  { id: 'in_progress', title: 'In Progress', color: 'bg-blue-50' },
  { id: 'in_review', title: 'In Review', color: 'bg-amber-50' },
  { id: 'completed', title: 'Completed', color: 'bg-green-50' },
];

const priorityColors = {
  low: 'bg-green-100 text-green-700',
  medium: 'bg-amber-100 text-amber-700',
  high: 'bg-red-100 text-red-700',
};

export function Missions() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMission, setSelectedMission] = useState<Mission | null>(null);

  const filteredMissions = missions.filter(
    (m) =>
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getMissionsByStatus = (status: string) => {
    return filteredMissions.filter((m) => m.status === status);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Mission Management</h1>
          <p className="text-slate-500 mt-1">
            Track and manage your projects efficiently
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
          <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4" />
            New Mission
          </Button>
        </div>
      </div>

      {/* Search and Stats */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input
            type="text"
            placeholder="Search missions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-10 bg-white border-slate-200 rounded-xl"
          />
        </div>
        <div className="flex items-center gap-4">
          {columns.map((col) => (
            <div key={col.id} className="flex items-center gap-2">
              <div className={`w-3 h-3 rounded-full bg-blue-500`} />
              <span className="text-sm text-slate-600">
                {col.title} ({getMissionsByStatus(col.id).length})
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((column) => (
          <div key={column.id} className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h3 className="font-semibold text-slate-700">{column.title}</h3>
              <span className="text-sm text-slate-400">
                {getMissionsByStatus(column.id).length}
              </span>
            </div>
            <div className={`rounded-xl p-3 min-h-[400px] space-y-3 ${column.color}`}>
              {getMissionsByStatus(column.id).map((mission) => (
                <MissionCard
                  key={mission.id}
                  mission={mission}
                  onClick={() => setSelectedMission(mission)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Mission Details Modal */}
      {selectedMission && (
        <MissionDetailsModal
          mission={selectedMission}
          onClose={() => setSelectedMission(null)}
        />
      )}
    </div>
  );
}

function MissionCard({
  mission,
  onClick,
}: {
  mission: Mission;
  onClick: () => void;
}) {
  return (
    <Card
      className="cursor-pointer hover:shadow-md transition-shadow border-slate-200/80"
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-3">
          <Badge className={`text-xs ${priorityColors[mission.priority]}`}>
            {mission.priority.toUpperCase()} PRIORITY
          </Badge>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2 -mt-2">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Edit</DropdownMenuItem>
              <DropdownMenuItem>Duplicate</DropdownMenuItem>
              <DropdownMenuItem className="text-red-600">Archive</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <h4 className="font-medium text-slate-800 mb-2">{mission.title}</h4>
        <p className="text-sm text-slate-500 line-clamp-2 mb-4">{mission.description}</p>

        <div className="flex items-center gap-2 mb-3">
          {mission.skills.slice(0, 2).map((skill) => (
            <span
              key={skill}
              className="text-xs px-2 py-1 bg-slate-100 text-slate-600 rounded-full"
            >
              {skill}
            </span>
          ))}
          {mission.skills.length > 2 && (
            <span className="text-xs text-slate-400">+{mission.skills.length - 2}</span>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-slate-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {new Date(mission.deadline).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
              })}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-4 h-4" />
              3
            </span>
          </div>
          <Avatar className="w-6 h-6">
            <AvatarImage src={mission.freelancer?.avatar} />
            <AvatarFallback className="text-xs bg-blue-100 text-blue-600">
              {mission.freelancer?.name?.charAt(0) || 'U'}
            </AvatarFallback>
          </Avatar>
        </div>

        {mission.progress > 0 && (
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-slate-500">Progress</span>
              <span className="font-medium text-slate-700">{mission.progress}%</span>
            </div>
            <Progress value={mission.progress} className="h-1.5" />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function MissionDetailsModal({
  mission,
  onClose,
}: {
  mission: Mission;
  onClose: () => void;
}) {
  const missionTasks = tasks.filter((t) => t.missionId === mission.id);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-auto">
        <CardHeader className="flex flex-row items-start justify-between pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Badge className={priorityColors[mission.priority]}>
                {mission.priority.toUpperCase()}
              </Badge>
              <Badge variant="outline" className="text-slate-600">
                {mission.status.replace('_', ' ').toUpperCase()}
              </Badge>
            </div>
            <CardTitle className="text-xl">{mission.title}</CardTitle>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              Edit
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              ×
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div>
            <h4 className="font-medium text-slate-700 mb-2">Description</h4>
            <p className="text-slate-600">{mission.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-slate-700 mb-2">Budget</h4>
              <p className="text-2xl font-bold text-slate-800">
                ${mission.budget.min.toLocaleString()} - ${mission.budget.max.toLocaleString()}
              </p>
              <p className="text-sm text-slate-500">{mission.budget.currency}</p>
            </div>
            <div>
              <h4 className="font-medium text-slate-700 mb-2">Deadline</h4>
              <p className="text-lg font-medium text-slate-800">
                {new Date(mission.deadline).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                })}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-medium text-slate-700 mb-3">Required Skills</h4>
            <div className="flex flex-wrap gap-2">
              {mission.skills.map((skill) => (
                <Badge key={skill} variant="secondary" className="px-3 py-1">
                  {skill}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-medium text-slate-700 mb-3">Tasks</h4>
            <div className="space-y-2">
              {missionTasks.length > 0 ? (
                missionTasks.map((task) => (
                  <div
                    key={task.id}
                    className="flex items-center gap-3 p-3 bg-slate-50 rounded-lg"
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${
                        task.status === 'done'
                          ? 'bg-green-500'
                          : task.status === 'in_progress'
                          ? 'bg-blue-500'
                          : 'bg-slate-300'
                      }`}
                    />
                    <span
                      className={`flex-1 ${
                        task.status === 'done' && 'line-through text-slate-400'
                      }`}
                    >
                      {task.title}
                    </span>
                    <Badge
                      className={`text-xs ${
                        task.priority === 'high'
                          ? 'bg-red-100 text-red-700'
                          : task.priority === 'medium'
                          ? 'bg-amber-100 text-amber-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {task.priority}
                    </Badge>
                  </div>
                ))
              ) : (
                <p className="text-slate-500 text-center py-4">No tasks yet</p>
              )}
            </div>
            <Button variant="outline" className="w-full mt-3 gap-2">
              <Plus className="w-4 h-4" />
              Add Task
            </Button>
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={mission.client?.avatar} />
                <AvatarFallback className="bg-blue-100 text-blue-600">
                  {mission.client?.companyName?.charAt(0) || 'C'}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-slate-800">{mission.client?.companyName}</p>
                <p className="text-sm text-slate-500">Client</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="gap-2">
                <MessageSquare className="w-4 h-4" />
                Message
              </Button>
              <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                <Paperclip className="w-4 h-4" />
                Attachments
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
