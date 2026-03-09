import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Bold,
  Italic,
  List,
  Link,
  Calendar,
  Upload,
  X,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Shield,
  Clock,
  Users,
} from 'lucide-react';

const steps = [
  { id: 1, title: 'General Info', description: 'Basic mission details' },
  { id: 2, title: 'Skills & Budget', description: 'Requirements and pricing' },
  { id: 3, title: 'Review & Post', description: 'Final verification' },
];

const commonSkills = [
  'React.js',
  'Node.js',
  'TypeScript',
  'Python',
  'UI/UX Design',
  'Figma',
  'AWS',
  'Docker',
  'GraphQL',
  'PostgreSQL',
  'MongoDB',
  'Next.js',
];

export function Publish() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    skills: [] as string[],
    deadline: '',
    budgetMin: '',
    budgetMax: '',
    category: '',
    experience: '',
    attachments: [] as File[],
  });

  const handleSkillAdd = (skill: string) => {
    if (!formData.skills.includes(skill)) {
      setFormData({ ...formData, skills: [...formData.skills, skill] });
    }
  };

  const handleSkillRemove = (skill: string) => {
    setFormData({ ...formData, skills: formData.skills.filter((s) => s !== skill) });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({
        ...formData,
        attachments: [...formData.attachments, ...Array.from(e.target.files)],
      });
    }
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.title && formData.description;
      case 2:
        return formData.skills.length > 0 && formData.budgetMin && formData.budgetMax;
      default:
        return true;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-2xl font-bold text-slate-800">Create New Mission</h1>
        <p className="text-slate-500 mt-1">
          Define your requirements to find the perfect professional match
        </p>
      </div>

      {/* Progress Steps */}
      <div className="relative">
        <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 -translate-y-1/2 rounded-full" />
        <div
          className="absolute top-1/2 left-0 h-1 bg-blue-500 -translate-y-1/2 rounded-full transition-all"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />
        <div className="relative flex justify-between">
          {steps.map((step) => (
            <div key={step.id} className="flex flex-col items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-all ${
                  currentStep >= step.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-slate-400 border-2 border-slate-200'
                }`}
              >
                {currentStep > step.id ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  step.id
                )}
              </div>
              <div className="mt-2 text-center">
                <p
                  className={`text-sm font-medium ${
                    currentStep >= step.id ? 'text-slate-800' : 'text-slate-400'
                  }`}
                >
                  {step.title}
                </p>
                <p className="text-xs text-slate-500">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <Card className="border-slate-200/80 shadow-sm">
        <CardContent className="p-8">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <Label htmlFor="title" className="text-sm font-medium text-slate-700">
                  Mission Title <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="title"
                  placeholder="e.g. Senior Fullstack Developer for AI Dashboard Project"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="mt-2 h-12"
                />
              </div>

              <div>
                <Label htmlFor="description" className="text-sm font-medium text-slate-700">
                  Detailed Description <span className="text-red-500">*</span>
                </Label>
                <div className="mt-2 border border-slate-200 rounded-xl overflow-hidden">
                  <div className="flex items-center gap-1 px-3 py-2 bg-slate-50 border-b border-slate-200">
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Bold className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Italic className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <List className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <Link className="w-4 h-4" />
                    </Button>
                  </div>
                  <Textarea
                    id="description"
                    placeholder="Describe the project goals, responsibilities, and key milestones..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="border-0 rounded-none min-h-[200px] resize-none"
                  />
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-slate-700">Category</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value })}
                >
                  <SelectTrigger className="mt-2 h-12">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="web-development">Web Development</SelectItem>
                    <SelectItem value="mobile-development">Mobile Development</SelectItem>
                    <SelectItem value="ui-ux-design">UI/UX Design</SelectItem>
                    <SelectItem value="data-science">Data Science</SelectItem>
                    <SelectItem value="marketing">Marketing</SelectItem>
                    <SelectItem value="writing">Writing & Content</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-slate-700">
                  Skills Required <span className="text-red-500">*</span>
                </Label>
                <div className="mt-2 flex flex-wrap gap-2">
                  {formData.skills.map((skill) => (
                    <Badge
                      key={skill}
                      className="bg-blue-100 text-blue-700 hover:bg-blue-200 cursor-pointer gap-1 px-3 py-1.5"
                      onClick={() => handleSkillRemove(skill)}
                    >
                      {skill}
                      <X className="w-3 h-3" />
                    </Badge>
                  ))}
                  <Input
                    placeholder="Add skill..."
                    className="w-32 h-9"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSkillAdd(e.currentTarget.value);
                        e.currentTarget.value = '';
                      }
                    }}
                  />
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <span className="text-sm text-slate-500">Suggested:</span>
                  {commonSkills
                    .filter((s) => !formData.skills.includes(s))
                    .slice(0, 6)
                    .map((skill) => (
                      <button
                        key={skill}
                        onClick={() => handleSkillAdd(skill)}
                        className="text-sm text-blue-600 hover:text-blue-700 hover:underline"
                      >
                        {skill}
                      </button>
                    ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium text-slate-700">Project Deadline</Label>
                  <div className="relative mt-2">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <Input
                      type="date"
                      value={formData.deadline}
                      onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                      className="pl-10 h-12"
                    />
                  </div>
                </div>
                <div>
                  <Label className="text-sm font-medium text-slate-700">Experience Level</Label>
                  <Select
                    value={formData.experience}
                    onValueChange={(value) => setFormData({ ...formData, experience: value })}
                  >
                    <SelectTrigger className="mt-2 h-12">
                      <SelectValue placeholder="Select level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="entry">Entry Level</SelectItem>
                      <SelectItem value="intermediate">Intermediate</SelectItem>
                      <SelectItem value="expert">Expert</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-slate-700">
                  Budget Range ($) <span className="text-red-500">*</span>
                </Label>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <Input
                      type="number"
                      placeholder="Min"
                      value={formData.budgetMin}
                      onChange={(e) => setFormData({ ...formData, budgetMin: e.target.value })}
                      className="pl-8 h-12"
                    />
                  </div>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">$</span>
                    <Input
                      type="number"
                      placeholder="Max"
                      value={formData.budgetMax}
                      onChange={(e) => setFormData({ ...formData, budgetMax: e.target.value })}
                      className="pl-8 h-12"
                    />
                  </div>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium text-slate-700">Project Attachments</Label>
                <div className="mt-2 border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:border-blue-300 transition-colors">
                  <Upload className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                  <p className="text-slate-600 font-medium">Click or drag files to upload</p>
                  <p className="text-sm text-slate-400 mt-1">
                    PDF, DOCX, ZIP or MP4 (max 50MB)
                  </p>
                  <Input
                    type="file"
                    multiple
                    className="hidden"
                    id="file-upload"
                    onChange={handleFileUpload}
                  />
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => document.getElementById('file-upload')?.click()}
                  >
                    Select Files
                  </Button>
                </div>
                {formData.attachments.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {formData.attachments.map((file, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between p-3 bg-slate-50 rounded-lg"
                      >
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <span className="text-xs font-medium text-blue-600">
                              {file.name.split('.').pop()?.toUpperCase()}
                            </span>
                          </div>
                          <div>
                            <p className="text-sm font-medium text-slate-700">{file.name}</p>
                            <p className="text-xs text-slate-500">
                              {(file.size / 1024 / 1024).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            setFormData({
                              ...formData,
                              attachments: formData.attachments.filter((_, i) => i !== index),
                            })
                          }
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Ready to Publish</h3>
                <p className="text-slate-500 mt-1">Review your mission details before posting</p>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 space-y-4">
                <div>
                  <p className="text-sm text-slate-500">Mission Title</p>
                  <p className="font-medium text-slate-800">{formData.title}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Description</p>
                  <p className="text-slate-700 line-clamp-3">{formData.description}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-slate-500">Budget</p>
                    <p className="font-medium text-slate-800">
                      ${formData.budgetMin} - ${formData.budgetMax}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-slate-500">Deadline</p>
                    <p className="font-medium text-slate-800">
                      {formData.deadline || 'Not set'}
                    </p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Skills Required</p>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {formData.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
                <Shield className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-medium text-slate-800">Secure platform</p>
                  <p className="text-sm text-slate-500">
                    Your mission will be reviewed before going live
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button
          variant="outline"
          onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
          disabled={currentStep === 1}
          className="gap-2"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </Button>
        {currentStep < steps.length ? (
          <Button
            onClick={() => setCurrentStep(currentStep + 1)}
            disabled={!isStepValid()}
            className="gap-2 bg-blue-600 hover:bg-blue-700"
          >
            Next Step
            <ChevronRight className="w-4 h-4" />
          </Button>
        ) : (
          <Button className="gap-2 bg-green-600 hover:bg-green-700">
            <CheckCircle2 className="w-4 h-4" />
            Publish Mission
          </Button>
        )}
      </div>

      {/* Trust Badges */}
      <div className="flex items-center justify-center gap-8 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Shield className="w-4 h-4" />
          <span>Secure platform</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Clock className="w-4 h-4" />
          <span>24/7 Priority support</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Users className="w-4 h-4" />
          <span>500k+ Experts</span>
        </div>
      </div>
    </div>
  );
}
