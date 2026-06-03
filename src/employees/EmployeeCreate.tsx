import { 
  Create, 
  SimpleForm, 
  TextInput, 
  SelectInput, 
  NumberInput, 
  BooleanInput,
  required,
  minValue
} from 'react-admin';

const validateRequired = required("Ce champ est obligatoire");
const validateSalary = [required(), minValue(1500, "Le salary minimum est de 1500 €")];

export const EmployeeCreate = () => (
  <Create redirect="list">
    <SimpleForm defaultValues={{ actif: true }}>
      <TextInput source="firstname" label="firstname" validate={validateRequired} />
      <TextInput source="lastname" label="lastname" validate={validateRequired} />
      <TextInput source="email" label="email" type="email" validate={validateRequired} />
      <SelectInput source="departement" label="departement" validate={validateRequired} choices={[
        { id: 'Informatique', name: 'Informatique' },
        { id: 'Marketing', name: 'Marketing' },
        { id: 'RH', name: 'RH' },
        { id: 'Finance', name: 'Finance' },
      ]} />
      <NumberInput source="salary" label="salary" validate={validateSalary} />
      <BooleanInput source="actif" label="actif" />
    </SimpleForm>
  </Create>
);