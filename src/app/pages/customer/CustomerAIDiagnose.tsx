import React from 'react';
import { CUSTOMER_AI_DIAGNOSE_SCHEMA } from '../../../constants/formSchemas';
import { FormValues } from '../../../types/forms';
import { SchemaForm } from '../../components/mvp/SchemaForm';
import { SectionCard } from '../../components/mvp/SectionCard';

export const CustomerAIDiagnose: React.FC = () => {
  const [diagnosis, setDiagnosis] = React.useState<null | {
    probableIssue: string;
    recommendedPackage: string;
    confidence: string;
  }>(null);

  const handleSubmit = (values: FormValues) => {
    const issueCategory = String(values.issueCategory ?? 'general');
    const map: Record<string, { issue: string; packageName: string; confidence: string }> = {
      electrician: { issue: 'Likely wiring fault', packageName: 'Electrical Safety + Repair', confidence: '84%' },
      plumber: { issue: 'Probable seal/water pressure issue', packageName: 'Leak Diagnosis + Fix', confidence: '81%' },
      'ac-service': { issue: 'Cooling efficiency drop', packageName: 'AC Deep Clean + Gas Check', confidence: '88%' },
      general: { issue: 'General maintenance issue', packageName: 'Standard Inspection Visit', confidence: '72%' },
    };
    const selected = map[issueCategory] ?? map.general;
    setDiagnosis({
      probableIssue: selected.issue,
      recommendedPackage: selected.packageName,
      confidence: selected.confidence,
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <SectionCard title="AI Diagnosis" description="Upload media and issue context to get an instant recommendation.">
        <SchemaForm fields={CUSTOMER_AI_DIAGNOSE_SCHEMA} submitLabel="Run Diagnosis" onSubmit={handleSubmit} />
      </SectionCard>

      <SectionCard title="Diagnosis Result" description="Preview generated package recommendation.">
        {diagnosis ? (
          <div className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Probable Issue</p>
              <p className="text-base font-semibold text-primary">{diagnosis.probableIssue}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Recommended Package</p>
              <p className="text-base font-semibold text-primary">{diagnosis.recommendedPackage}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">Confidence</p>
              <p className="inline-flex rounded-full bg-success/15 px-2.5 py-1 text-sm font-semibold text-success">
                {diagnosis.confidence}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Run diagnosis to see probable issue, package, and confidence.</p>
        )}
      </SectionCard>
    </div>
  );
};
