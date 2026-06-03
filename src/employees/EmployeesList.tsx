import { 
  List, 
  Datagrid, 
  TextField, 
  NumberField, 
  BooleanField, 
  SearchInput, 
  SelectInput,
  EditButton,
  DeleteButton
} from 'react-admin';

const employeeFilters = [
  <SearchInput source="q" alwaysOn />,
  <SelectInput source="departement" choices={[
    { id: 'Informatique', name: 'Informatique' },
    { id: 'Marketing', name: 'Marketing' },
    { id: 'RH', name: 'RH' },
    { id: 'Finance', name: 'Finance' },
  ]} />
];

export const EmployeesList = () => (
  <List filters={employeeFilters} perPage={5}>
    <Datagrid rowClick="show">
      <TextField source="firstname" />
      <TextField source="lastname" />
      <TextField source="email" />
      <TextField source="departement" label="departement" />
      <NumberField 
        source="salary" 
        label="salary"
      />
      <BooleanField source="actif" label="actif" />
      <EditButton />
      <DeleteButton />
    </Datagrid>
  </List>
);