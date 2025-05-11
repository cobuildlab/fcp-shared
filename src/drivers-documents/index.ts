export enum DriverDocumentType {
  All = 'ALL',
  CommercialDriverLicense = 'COMMERCIAL_DRIVER_LICENSE', // This was changed from 'DRIVER_LICENSE' to 'COMMERCIAL_DRIVER_LICENSE'
  EmploymentApplication = 'EMPLOYMENT_APPLICATION',
  MvrReport = 'MVR_REPORT',
  MedicalCertificate = 'MEDICAL_CERTIFICATE',
  MedicalExaminerVerificationNote = 'MEDICAL_EXAMINER_VERIFICATION_NOTE',
}

export type DriverDocumentTypeValues = `${DriverDocumentType}`;

export const DRIVER_DOCUMENT_TYPES = [
  {
    name: 'All',
    value: DriverDocumentType.All,
  },
  {
    name: 'Commercial Driver License',
    value: DriverDocumentType.CommercialDriverLicense,
  },
  {
    name: 'Employment Application',
    value: DriverDocumentType.EmploymentApplication,
  },
  {
    name: 'MVR Report',
    value: DriverDocumentType.MvrReport,
  },
  {
    name: 'Medical Certificate',
    value: DriverDocumentType.MedicalCertificate,
  },
  {
    name: 'Medical Examiner Verification Note',
    value: DriverDocumentType.MedicalExaminerVerificationNote,
  },
];

export * from './commercial-driver-license';
