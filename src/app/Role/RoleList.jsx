import { useState } from 'react';
import { Box, styled, Fab, Icon } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import RoleForm from './RoleForm';
import RoleTable from './RoleTable';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const RoleList = () => {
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
      
      <Fab
        size="small"
        color="secondary"
        aria-label="Add"
        className="button"
        onClick={handleButtonClick}
      >
        <Icon>add</Icon>
      </Fab>

      <RoleForm
        buttonFormState={buttonFormState}
        reload={reloadChild}
        func={pull_data}
        title="Add Role"
      />

      <Box py="12px" />

      <SimpleCard title="Role List">
        <RoleTable reload={reloadChild} func={pull_table_data} />
      </SimpleCard>
    </Container>
  );
};

export default RoleList;
