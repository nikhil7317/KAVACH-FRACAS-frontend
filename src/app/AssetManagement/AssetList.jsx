import { useState } from 'react';
import { Box, styled, Fab, Icon, Button } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import AssetForm from './AssetForm';
import AddIcon from '@mui/icons-material/Add';
import AssetTable from './AssetTable';

const Container = styled('div')(({ theme }) => ({
  margin: '10px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const AssetList = () => {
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

      <AssetForm buttonFormState={buttonFormState} func={pull_data} title="Add New Asset" />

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
        <AssetTable reload={reloadChild} func={pull_table_data} />
      </SimpleCard>
    </Container>
  );
};

export default AssetList;
