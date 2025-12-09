import { useState } from 'react';
import { Box, styled, Fab, Icon } from '@mui/material';
import { Breadcrumb, SimpleCard } from 'app/components';
import CategoryForm from './CategoryForm';
import CategoryTable from './CategoryTable';

const Container = styled('div')(({ theme }) => ({
  margin: '30px',
  [theme.breakpoints.down('sm')]: { margin: '16px' },
  '& .breadcrumb': {
    marginBottom: '30px',
    [theme.breakpoints.down('sm')]: { marginBottom: '16px' }
  }
}));

const CategoryList = () => {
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
      
      <CategoryForm
        buttonFormState={buttonFormState}
        reload={reloadChild}
        func={pull_data}
        title="Add Category"
      />

      <SimpleCard >
        <Fab
          size="small"
          color="secondary"
          aria-label="Add"
          className="button"
          onClick={handleButtonClick}
        >
          <Icon>add</Icon>
        </Fab>
        <CategoryTable reload={reloadChild} func={pull_table_data} />
      </SimpleCard>
    </Container>
  );
};

export default CategoryList;
