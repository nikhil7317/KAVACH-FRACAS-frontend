import { useState } from 'react';
import { Box, styled, Fab, Icon, Button } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import LocoMaintenanceIAForm from './LocoMaintenanceIAForm';
import AddIcon from '@mui/icons-material/Add';
import LocoMaintenanceIATable from './LocoMaintenanceIATable';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const LocoMaintenanceIAList = () => {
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
        <LocoMaintenanceIATable reload={reloadChild} func={pull_table_data} />
      </SimpleCard>
    </Container>
  );
};

export default LocoMaintenanceIAList;
