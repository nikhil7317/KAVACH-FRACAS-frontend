import { useState } from 'react';
import { Box, styled, Fab, Icon, Button } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import LocoMaintenanceIOHForm from './LocoMaintenanceIOHForm';
import AddIcon from '@mui/icons-material/Add';
import LocoMaintenanceIOHTable from './LocoMaintenanceIOHTable';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const LocoMaintenanceIOHList = () => {
  const [buttonFormState, setButtonState] = useState(false);
  const handleButtonClick = () => setButtonState(true);
  const [reloadChild, setReloadChild] = useState(false);

  const pull_data = (data) => {
    setButtonState(data.form);
    setReloadChild(data.table);
  };

  const pull_table_data = (data) => {
    setButtonState(data.form);
    setReloadChild(data.table);
  };

  return (
    <Container>

      <SimpleCard>
        <LocoMaintenanceIOHTable reload={reloadChild} func={pull_table_data} />
      </SimpleCard>
    </Container>
  );
};

export default LocoMaintenanceIOHList;
