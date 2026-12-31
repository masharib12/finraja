import { EnquiryForm } from '../EnquiryForm.tsx';

interface RegistrationFormProps {
  sourcePage: string;
  defaultService?: string;
  defaultState?: string;
  defaultDistrict?: string;
  defaultCost?: string;
  defaultUnitSize?: string;
  defaultStage?: string;
  dark?: boolean;
  title?: string;
  submitLabel?: string;
}

/**
 * Unified Registration Form reused across all Finraja service, central scheme,
 * and state scheme pages — powered directly by EnquiryForm (POST /api/enquiries).
 */
export function RegistrationForm({
  sourcePage,
  defaultService = '',
  defaultState = '',
  defaultDistrict = '',
  defaultCost = '',
  defaultUnitSize = '',
  defaultStage = '',
  dark = false,
  title = 'Registration Form',
  submitLabel = 'Submit',
}: RegistrationFormProps) {
  return (
    <EnquiryForm
      sourcePage={sourcePage}
      defaultService={defaultService}
      defaultState={defaultState}
      defaultDistrict={defaultDistrict}
      defaultCost={defaultCost}
      defaultUnitSize={defaultUnitSize}
      defaultStage={defaultStage}
      variant="registration"
      dark={dark}
      title={title}
      submitLabel={submitLabel}
    />
  );
}
