import { DemoRecordForm } from '@/components/admin/demo-record-form';

export default function NewPatientPage() {
  return (
    <DemoRecordForm
      title="Add patient"
      description="Register a new patient record."
      backHref="/admin/patients"
      backLabel="Patients"
      submitLabel="Add patient"
      fields={[
        { name: 'name', label: 'Full name', required: true },
        { name: 'dob', label: 'Date of birth', type: 'date', required: true },
        { name: 'email', label: 'Email', type: 'email' },
        { name: 'phone', label: 'Phone', type: 'tel', required: true },
        { name: 'insurance', label: 'Insurance provider' },
      ]}
    />
  );
}
