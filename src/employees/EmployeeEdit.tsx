import { 
  Edit, 
  SimpleForm, 
  TextInput, 
  SelectInput, 
  NumberInput, 
  BooleanInput,
  useRecordContext,
  required,
  minValue
} from 'react-admin';

const validateRequired = required("Ce champ est obligatoire");
const validateSalary = [required(), minValue(1500, "Le salaire minimum est de 1500 €")];

const EmployeeTitle = () => {
  const record = useRecordContext();
  return record ? <span>Modifier : {record.prenom} </span> : null;
};

export const EmployeeEdit = () => (
  <Edit title={<EmployeeTitle />}>
    <SimpleForm>
      <TextInput source="prenom" label="prenom" validate={validateRequired} />
      <TextInput source="Email" label="Email" type="email" validate={validateRequired} />
      <SelectInput source="departement" label="departement" validate={validateRequired} choices={[
        { id: 'Informatique', name: 'Informatique' },
        { id: 'Marketing', name: 'Marketing' },
        { id: 'RH', name: 'RH' },
        { id: 'Finance', name: 'Finance' },
      ]} />
      <NumberInput source="Salaire" label="Salaire" validate={validateSalary} />
      <BooleanInput source="actif" label="actif" />
    </SimpleForm>
  </Edit>
);