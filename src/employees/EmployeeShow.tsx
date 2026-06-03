import { 
  Show, 
  SimpleShowLayout, 
  TextField, 
  NumberField, 
  BooleanField,
  TopToolbar,
  ListButton,
  EditButton
} from 'react-admin';

const ShowActions = () => (
  <TopToolbar>
    <ListButton />
    <EditButton />
  </TopToolbar>
);

export const EmployeeShow = () => (
  <Show actions={<ShowActions />}>
    <SimpleShowLayout>
      <TextField source="prenom" />
      <TextField source="Email" />
      <TextField source="departement" label="departement" />
      <NumberField 
        source="salary" 
        label="salary"
      />
      <BooleanField source="actif" label="actif" />
    </SimpleShowLayout>
  </Show>
);