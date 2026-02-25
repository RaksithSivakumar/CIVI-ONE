import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { FileUp, CheckCircle2 } from 'lucide-react';

type StepId = 1 | 2 | 3 | 4 | 5 | 6;

type StepConfig = {
  id: StepId;
  label: string;
};

const STEPS: StepConfig[] = [
  { id: 1, label: 'Department' },
  { id: 2, label: 'Issue Type' },
  { id: 3, label: 'Describe' },
  { id: 4, label: 'Documents' },
  { id: 5, label: 'Review' },
];

type ComplaintFormData = {
  department: 'electricity' | 'gas' | 'municipal';
  serviceType: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  location: string;
  documents: string[];
};

type Props = {
  initialLocation?: string;
  onSubmit: (payload: ComplaintFormData) => Promise<{ referenceNumber?: string }>;
};

export function ComplaintWizard({ initialLocation, onSubmit }: Props) {
  const [step, setStep] = useState<StepId>(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const [formData, setFormData] = useState<ComplaintFormData>({
    department: 'electricity',
    serviceType: 'power-outage',
    description: '',
    priority: 'medium',
    location: initialLocation || '',
    documents: [],
  });

  const serviceTypes = {
    electricity: ['power-outage', 'meter-issue', 'billing-dispute'],
    gas: ['gas-leakage', 'meter-issue', 'billing-dispute'],
    municipal: ['water-issue', 'garbage', 'streetlight', 'property-tax', 'sewage-issue'],
  };

  const progressValue = (step / 5) * 100;

  const generatedLocalRef =
    referenceId ||
    `CIVI-REQ-2026-${Math.floor(1000 + Math.random() * 9000).toString()}`;

  const goNext = () => {
    setStep((prev) => (prev < 5 ? ((prev + 1) as StepId) : prev));
  };

  const goBack = () => {
    setStep((prev) => (prev > 1 ? ((prev - 1) as StepId) : prev));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const result = await onSubmit(formData);
      if (result?.referenceNumber) {
        setReferenceId(result.referenceNumber);
      }
      setStep(6);
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentIndex = STEPS.findIndex((s) => s.id === step);

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-400">
          <p className="font-medium uppercase tracking-[0.16em]">
            Step {Math.min(step, 5)} of {STEPS.length}
          </p>
          {step <= 5 && (
            <p className="text-[11px]">
              {STEPS[currentIndex]?.label || ''}{' '}
              <span className="text-slate-500">· Guided complaint intake</span>
            </p>
          )}
        </div>
        <Progress value={progressValue} className="h-1.5 bg-slate-900" />
        <div className="flex gap-1.5 text-[10px] text-slate-400">
          {STEPS.map((s, idx) => (
            <div
              key={s.id}
              className={cn(
                'flex-1 rounded-full border border-slate-800/80 bg-slate-950/70 px-2 py-1 text-center',
                idx <= currentIndex && 'border-emerald-500/60 bg-emerald-500/10 text-emerald-200',
              )}
            >
              {s.label}
            </div>
          ))}
        </div>
      </div>

      <Card className="border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <CardHeader>
          <CardTitle className="text-base">Guided Complaint Filing</CardTitle>
          <CardDescription className="text-xs text-slate-400">
            Capture the right metadata for faster SLA-based resolution across utilities.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            {step === 1 && (
              <WizardStep keyId={1}>
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Select Department
                    </label>
                    <Select
                      value={formData.department}
                      onValueChange={(val) =>
                        setFormData((d) => ({
                          ...d,
                          department: val as any,
                          serviceType: '',
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Choose a department" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="electricity">Electricity Utility</SelectItem>
                        <SelectItem value="gas">Gas Distribution</SelectItem>
                        <SelectItem value="municipal">Municipal Corporation</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="mt-2 text-[11px] text-slate-500">
                      CIVI-ONE will route your request to the correct line department and enforcing officer.
                    </p>
                  </div>
                </div>
              </WizardStep>
            )}

            {step === 2 && (
              <WizardStep keyId={2}>
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Issue Type
                    </label>
                    <Select
                      value={formData.serviceType}
                      onValueChange={(val) => setFormData((d) => ({ ...d, serviceType: val }))}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select issue type" />
                      </SelectTrigger>
                      <SelectContent>
                        {(serviceTypes[formData.department] || []).map((type) => (
                          <SelectItem key={type} value={type}>
                            {type.replace(/-/g, ' ')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Priority
                    </label>
                    <Select
                      value={formData.priority}
                      onValueChange={(val) =>
                        setFormData((d) => ({ ...d, priority: val as ComplaintFormData['priority'] }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low · Informational</SelectItem>
                        <SelectItem value="medium">Medium · Standard SLA</SelectItem>
                        <SelectItem value="high">High · Field visit required</SelectItem>
                        <SelectItem value="urgent">Urgent · Citizen safety</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </WizardStep>
            )}

            {step === 3 && (
              <WizardStep keyId={3}>
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Describe Issue
                    </label>
                    <Textarea
                      rows={5}
                      placeholder="Describe what happened, since when, and any contextual details that will help the field team resolve this faster."
                      value={formData.description}
                      onChange={(e) =>
                        setFormData((d) => ({ ...d, description: e.target.value }))
                      }
                    />
                    <p className="mt-2 text-[11px] text-slate-500">
                      Avoid sharing sensitive personal data. Focus on the physical issue, timelines, and any supporting meter or account IDs.
                    </p>
                  </div>
                  <div>
                    <label className="mb-2 block text-sm font-medium text-slate-200">
                      Location
                    </label>
                    <Input
                      placeholder="Flat / House, Street, Ward"
                      value={formData.location}
                      onChange={(e) =>
                        setFormData((d) => ({ ...d, location: e.target.value }))
                      }
                    />
                  </div>
                </div>
              </WizardStep>
            )}

            {step === 4 && (
              <WizardStep keyId={4}>
                <div className="space-y-4">
                  <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-950/60 p-4 text-xs text-slate-400">
                    <div className="mb-2 flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900/80">
                        <FileUp className="h-3.5 w-3.5 text-emerald-300" />
                      </span>
                      <div>
                        <p className="text-sm font-medium text-slate-100">
                          Upload Supporting Document (Optional)
                        </p>
                        <p className="text-[11px] text-slate-500">
                          Site photos, meter images, previous bills or notices.
                        </p>
                      </div>
                    </div>
                    <div className="mt-3 grid gap-2 text-[11px]">
                      <Button
                        type="button"
                        variant="outline"
                        className="h-8 justify-start border-slate-700/80 bg-slate-950/80 text-[11px]"
                        disabled
                      >
                        <FileUp className="mr-2 h-3.5 w-3.5" />
                        Drag & drop files or browse (demo)
                      </Button>
                      <p className="text-slate-500">
                        Attachments are simulated in this demo environment but behave like secure,
                        audit-ready uploads in production.
                      </p>
                    </div>
                  </div>
                </div>
              </WizardStep>
            )}

            {step === 5 && (
              <WizardStep keyId={5}>
                <div className="space-y-4 text-xs text-slate-300">
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-50">
                      Review & Confirm
                    </p>
                    <p className="text-[11px] text-slate-500">
                      Your request will be stamped with a unique CIVI-ONE reference and routed to
                      the responsible officer.
                    </p>
                  </div>
                  <dl className="grid gap-3 rounded-xl border border-slate-800/80 bg-slate-950/70 p-4">
                    <ReviewRow label="Department">
                      {formData.department.charAt(0).toUpperCase() + formData.department.slice(1)}
                    </ReviewRow>
                    <ReviewRow label="Issue Type">
                      {formData.serviceType.replace(/-/g, ' ')}
                    </ReviewRow>
                    <ReviewRow label="Priority">
                      <Badge
                        className={cn(
                          'border px-2 py-0.5 text-[10px] font-semibold uppercase',
                          formData.priority === 'urgent'
                            ? 'border-rose-500/60 bg-rose-500/10 text-rose-100'
                            : formData.priority === 'high'
                            ? 'border-amber-500/60 bg-amber-500/10 text-amber-100'
                            : formData.priority === 'medium'
                            ? 'border-sky-500/60 bg-sky-500/10 text-sky-100'
                            : 'border-slate-500/60 bg-slate-500/10 text-slate-100',
                        )}
                      >
                        {formData.priority}
                      </Badge>
                    </ReviewRow>
                    <ReviewRow label="Location">{formData.location}</ReviewRow>
                    <ReviewRow label="Description">
                      <p className="whitespace-pre-wrap text-[11px] leading-relaxed text-slate-300">
                        {formData.description}
                      </p>
                    </ReviewRow>
                  </dl>
                </div>
              </WizardStep>
            )}

            {step === 6 && (
              <WizardStep keyId={6}>
                <div className="space-y-4 text-center text-xs text-slate-300">
                  <div className="flex justify-center">
                    <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15">
                      <motion.div
                        className="absolute inset-0 rounded-full border border-emerald-500/40"
                        animate={{ scale: [1, 1.12, 1] }}
                        transition={{ repeat: Infinity, duration: 1.9 }}
                      />
                      <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-50">
                      Complaint Submitted
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Track this request in your CIVI-ONE dashboard using the reference below.
                    </p>
                  </div>
                  <div className="flex flex-col items-center gap-1.5">
                    <Badge className="border-emerald-500/50 bg-emerald-500/10 font-mono text-[11px] text-emerald-100">
                      Reference ID · {generatedLocalRef}
                    </Badge>
                    <p className="text-[11px] text-slate-500">
                      We&apos;ve aligned to the GOVTECH convention{' '}
                      <span className="font-mono text-slate-300">
                        CIVI-REQ-2026-XXXX
                      </span>{' '}
                      for this demo.
                    </p>
                  </div>
                </div>
              </WizardStep>
            )}
          </AnimatePresence>

          {step <= 5 && (
            <div className="mt-6 flex items-center justify-between">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={goBack}
                disabled={step === 1 || isSubmitting}
              >
                Back
              </Button>
              <div className="flex items-center gap-2">
                {step < 5 && (
                  <Button
                    type="button"
                    size="sm"
                    className="text-xs"
                    onClick={goNext}
                    disabled={isSubmitting}
                  >
                    Continue
                  </Button>
                )}
                {step === 5 && (
                  <Button
                    type="button"
                    size="sm"
                    className="text-xs"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
                  </Button>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function WizardStep({ children, keyId }: { children: React.ReactNode; keyId: StepId }) {
  return (
    <motion.div
      key={keyId}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18 }}
      className="space-y-4 text-sm"
    >
      {children}
    </motion.div>
  );
}

function ReviewRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[120px_minmax(0,1fr)] gap-3 text-[11px]">
      <dt className="text-slate-500">{label}</dt>
      <dd className="text-slate-100">{children}</dd>
    </div>
  );
}

