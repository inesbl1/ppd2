import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  FileText,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Shield,
  Calendar,
  DollarSign,
  FileSignature,
  type LucideIcon,
} from 'lucide-react';
import { contracts } from '@/data/mock';
import type { Contract } from '@/types';

const contractStatuses = {
  draft: { label: 'Draft', color: 'bg-slate-100 text-slate-700' },
  sent: { label: 'Sent', color: 'bg-blue-100 text-blue-700' },
  signed_by_client: { label: 'Signed by Client', color: 'bg-amber-100 text-amber-700' },
  signed_by_freelancer: { label: 'Signed by You', color: 'bg-amber-100 text-amber-700' },
  active: { label: 'Active', color: 'bg-green-100 text-green-700' },
  completed: { label: 'Completed', color: 'bg-purple-100 text-purple-700' },
};

export function Contracts() {
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);
  const [activeTab, setActiveTab] = useState('all');

  const filteredContracts = contracts.filter((c) => {
    if (activeTab === 'all') return true;
    if (activeTab === 'active') return c.status === 'active';
    if (activeTab === 'completed') return c.status === 'completed';
    if (activeTab === 'pending') return ['draft', 'sent', 'signed_by_client', 'signed_by_freelancer'].includes(c.status);
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Contracts & Agreements</h1>
          <p className="text-slate-500 mt-1">
            Manage your contracts, milestones, and electronic signatures
          </p>
        </div>
        <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
          <FileText className="w-4 h-4" />
          Create New Contract
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Total Contracts"
          value={contracts.length.toString()}
          icon={FileText}
          color="bg-blue-100 text-blue-600"
        />
        <StatCard
          title="Active"
          value={contracts.filter((c) => c.status === 'active').length.toString()}
          icon={CheckCircle2}
          color="bg-green-100 text-green-600"
        />
        <StatCard
          title="Pending Signature"
          value={contracts.filter((c) => ['draft', 'sent'].includes(c.status)).length.toString()}
          icon={Clock}
          color="bg-amber-100 text-amber-600"
        />
        <StatCard
          title="Completed"
          value={contracts.filter((c) => c.status === 'completed').length.toString()}
          icon={Shield}
          color="bg-purple-100 text-purple-600"
        />
      </div>

      {/* Contracts List */}
      <Card className="border-slate-200/80 shadow-sm">
        <CardHeader className="pb-4">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="bg-slate-100">
              <TabsTrigger value="all">All Contracts</TabsTrigger>
              <TabsTrigger value="active">Active</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>
          </Tabs>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredContracts.map((contract) => (
              <ContractCard
                key={contract.id}
                contract={contract}
                onClick={() => setSelectedContract(contract)}
              />
            ))}
            {filteredContracts.length === 0 && (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-500">No contracts found</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Contract Details Modal */}
      {selectedContract && (
        <ContractDetailsModal
          contract={selectedContract}
          onClose={() => setSelectedContract(null)}
        />
      )}
    </div>
  );
}

function ContractCard({
  contract,
  onClick,
}: {
  contract: Contract;
  onClick: () => void;
}) {
  const status = contractStatuses[contract.status];
  const completedMilestones = contract.terms.milestones.filter(
    (m) => m.status === 'paid'
  ).length;
  const totalMilestones = contract.terms.milestones.length;
  const progress = (completedMilestones / totalMilestones) * 100;

  return (
    <div
      onClick={onClick}
      className="p-6 rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
            <FileText className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">{contract.title}</h3>
            <p className="text-sm text-slate-500 mt-1">{contract.id}</p>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-2">
                <Avatar className="w-6 h-6">
                  <AvatarImage src={contract.client.avatar} />
                  <AvatarFallback className="text-xs bg-blue-100 text-blue-600">
                    {contract.client.companyName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm text-slate-600">{contract.client.companyName}</span>
              </div>
              <span className="text-slate-300">|</span>
              <span className="text-sm text-slate-500">
                {new Date(contract.terms.startDate).toLocaleDateString()} -{' '}
                {new Date(contract.terms.endDate).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <Badge className={status.color}>{status.label}</Badge>
          <p className="text-lg font-semibold text-slate-800 mt-2">
            ${contract.terms.milestones.reduce((sum, m) => sum + m.amount, 0).toLocaleString()}
          </p>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-slate-100">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-slate-500">Milestone Progress</span>
          <span className="text-sm font-medium text-slate-700">
            {completedMilestones}/{totalMilestones} completed
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>
    </div>
  );
}

function ContractDetailsModal({
  contract,
  onClose,
}: {
  contract: Contract;
  onClose: () => void;
}) {
  const status = contractStatuses[contract.status];

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle className="text-xl">{contract.title}</DialogTitle>
              <p className="text-sm text-slate-500 mt-1">{contract.id}</p>
            </div>
            <Badge className={status.color}>{status.label}</Badge>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Parties */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-500 mb-2">Client</p>
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={contract.client.avatar} />
                  <AvatarFallback className="bg-blue-100 text-blue-600">
                    {contract.client.companyName?.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-slate-800">{contract.client.companyName}</p>
                  <p className="text-sm text-slate-500">{contract.client.email}</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <p className="text-sm text-slate-500 mb-2">Freelancer</p>
              <div className="flex items-center gap-3">
                <Avatar className="w-10 h-10">
                  <AvatarImage src={contract.freelancer.avatar} />
                  <AvatarFallback className="bg-blue-100 text-blue-600">
                    {contract.freelancer.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-slate-800">{contract.freelancer.name}</p>
                  <p className="text-sm text-slate-500">{contract.freelancer.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contract Terms */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-3">Contract Terms</h4>
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 border border-slate-200 rounded-xl">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Start Date</span>
                </div>
                <p className="font-medium text-slate-800">
                  {new Date(contract.terms.startDate).toLocaleDateString()}
                </p>
              </div>
              <div className="p-4 border border-slate-200 rounded-xl">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">End Date</span>
                </div>
                <p className="font-medium text-slate-800">
                  {new Date(contract.terms.endDate).toLocaleDateString()}
                </p>
              </div>
              <div className="p-4 border border-slate-200 rounded-xl">
                <div className="flex items-center gap-2 text-slate-500 mb-1">
                  <DollarSign className="w-4 h-4" />
                  <span className="text-sm">Payment Terms</span>
                </div>
                <p className="font-medium text-slate-800">{contract.terms.paymentTerms}</p>
              </div>
            </div>
          </div>

          {/* Milestones */}
          <div>
            <h4 className="font-semibold text-slate-800 mb-3">Milestones</h4>
            <div className="space-y-3">
              {contract.terms.milestones.map((milestone, index) => (
                <div
                  key={milestone.id}
                  className="flex items-center gap-4 p-4 border border-slate-200 rounded-xl"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      milestone.status === 'paid'
                        ? 'bg-green-100 text-green-600'
                        : milestone.status === 'submitted'
                        ? 'bg-amber-100 text-amber-600'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {milestone.status === 'paid' ? (
                      <CheckCircle2 className="w-5 h-5" />
                    ) : (
                      <span className="font-medium">{index + 1}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-slate-800">{milestone.title}</p>
                    <p className="text-sm text-slate-500">{milestone.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-slate-800">
                      ${milestone.amount.toLocaleString()}
                    </p>
                    <p className="text-sm text-slate-500">
                      Due {new Date(milestone.dueDate).toLocaleDateString()}
                    </p>
                  </div>
                  <Badge
                    className={
                      milestone.status === 'paid'
                        ? 'bg-green-100 text-green-700'
                        : milestone.status === 'submitted'
                        ? 'bg-amber-100 text-amber-700'
                        : 'bg-slate-100 text-slate-700'
                    }
                  >
                    {milestone.status}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200">
            <Button variant="outline" className="gap-2">
              <Eye className="w-4 h-4" />
              Preview
            </Button>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Download PDF
            </Button>
            {!contract.freelancerSignedAt && (
              <Button className="gap-2 bg-blue-600 hover:bg-blue-700">
                <FileSignature className="w-4 h-4" />
                Sign Now
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function StatCard({
  title,
  value,
  icon: Icon,
  color,
}: {
  title: string;
  value: string;
  icon: LucideIcon;
  color: string;
}) {
  return (
    <Card className="border-slate-200/80 shadow-sm">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className={['w-12 h-12 rounded-xl flex items-center justify-center', color].join(' ')}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="text-2xl font-bold text-slate-800">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
