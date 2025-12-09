import { useState } from 'react';
import { Box, styled, Fab, Icon, Button, IconButton, Tooltip } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import IncidentFormMulti from './IncidentFormMulti';
import IncidentForm from './IncidentForm';
import AddIcon from '@mui/icons-material/Add';
import IncidentTable from './IncidentTable';
import IncidentImport from './IncidentImport';

const Container = styled('div')(({ theme }) => ({
  margin: '10px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const IncidentList = () => {
  const [buttonFormState, setButtonState] = useState(false);
  const [buttonImportState, setButtonImportState] = useState(false);

  const handleButtonClick = () => {
    setButtonState(true);
    setReloadChild(false);
  };

  const handleImportButtonClick = () => setButtonImportState(true);
  const [reloadChild, setReloadChild] = useState(false);

  const pull_data = (data) => {
    setButtonState(data.form);
    setButtonImportState(data.form);
    setReloadChild(data.table);
  };

  const pull_table_data = (data) => {
    setButtonState(data.form);
    setReloadChild(data.table);
  };


  return (
    <Container>

      {/* <IncidentForm buttonFormState={buttonFormState} func={pull_data} title="Add New Incident" /> */}

      {/* <IncidentFormMulti
        buttonFormState={buttonFormState}
        func={pull_data}
        title="Add Kavach Incidents"
      /> */}

      <IncidentImport buttonImportState={buttonImportState} func={pull_data} title="Import Incidents" />

      <SimpleCard>
        {/* <Tooltip title="Add Incidents" arrow>
          <Fab
            size="small"
            color="secondary"
            aria-label="Add"
            className="button"
            onClick={handleButtonClick}
            sx={{ padding: 0, minWidth: 'auto', mx: 0.5 }}
          >
            <Icon>add</Icon>
          </Fab>
        </Tooltip> */}

        {/* <IconButton className="button" aria-label="Import Incidents" color="primary" onClick={handleImportButtonClick}>
          <Icon>cloud_upload</Icon>
        </IconButton> */}
        <IncidentTable reload={reloadChild} func={pull_table_data} />
      </SimpleCard>
    </Container>
  );
};

export default IncidentList;
