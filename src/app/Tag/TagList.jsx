import { useState } from "react";
import { Box, styled, Fab, Icon } from "@mui/material";
import { Breadcrumb, SimpleCard } from "app/components";
import TagForm from "./TagForm";
import TagTable from "./TagTable";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const TagList = () => {
  const [buttonFormState, setButtonState] = useState(false);
  const [reloadChild, setReloadChild] = useState(false);
  const handleButtonClick = () => setButtonState(true);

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
       <h5>Tag Details</h5>
      <TagForm
        buttonFormState={buttonFormState}
        reloadChild={reloadChild}
        func={pull_data}
        title="Add Tag"
      />

      <SimpleCard>
        <Fab
          size="small"
          color="secondary"
          aria-label="Add"
          className="button"
          onClick={() => handleButtonClick()} 
        >
          <Icon>add</Icon>
        </Fab>
        <TagTable reload={reloadChild} func={pull_table_data} />
      </SimpleCard>
    </Container>
  );
};

export default TagList;