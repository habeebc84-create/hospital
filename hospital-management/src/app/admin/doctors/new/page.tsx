import { DemoRecordForm } from '@/components/admin/demo-record-form';
import { SPECIALTIES } from '@/lib/mock-data';

export default function NewDoctorPage() {
  return (
    <DemoRecordForm
      title="Add doctor"
      description="Add a new doctor to the staff list."
      backHref="/admin/doctors"
      backLabel="Doctors"
      submitLabel="Add doctor"
      fields={[
        { name: 'name', label: 'Full name', required: true, placeholder: 'Dr. Priya Rao' },
        { name: 'specialty', label: 'Specialty', type: 'select', required: true, options: SPECIALTIES.map((s) => ({ value: s.id, label: s.name })) },
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'phone', label: 'Phone', type: 'tel' },
      ]}
    />
  );
}
