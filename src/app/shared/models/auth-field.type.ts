export type AuthField = {
  id: string;
  label: string;
  type: 'text' | 'email' | 'password';
  controlName: string;
  placeholder: string;
  validators: any[];
  validationMessages: { [key: string]: string };
};
