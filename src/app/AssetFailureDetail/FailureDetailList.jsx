import { useState } from 'react';
import { Box, styled, Fab, Icon, Button } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
// import FailureDetailForm from './FailureDetailForm';
import AddIcon from '@mui/icons-material/Add';
import FailureDetailTable from './FailureDetailTable';
import FailureDetailForm from './FailureDetailForm';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const FailureDetailList = () => {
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

      <FailureDetailForm buttonFormState={buttonFormState} func={pull_data} title="Add Asset Failure Details" />

      <SimpleCard>
        <Fab
          size="small"
          color="secondary"
          aria-label="Add"
          className="button"
          onClick={handleButtonClick}
        >
          <Icon>add</Icon>
        </Fab>
        <FailureDetailTable reload={reloadChild} func={pull_table_data} />
      </SimpleCard>
    </Container>
  );
};

export default FailureDetailList;
