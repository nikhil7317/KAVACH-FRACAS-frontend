import {
  Dialog,
  DialogContent,
  Card,
  CardContent,
  Grid,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Button,
  
} from '@mui/material';
import { ValidatorForm } from 'react-material-ui-form-validator';
import { Span } from 'app/components/Typography';
import { LoadingButton } from '@mui/lab';

const MaintenanceFilter = ({
  open,
  onClose,
  onFilterSubmit,
  loading,
  filterValues,
  onFilterChange,
  maintenanceTypes,
}) => {
  return (
    <Dialog open={open} onClose={onClose} aria-labelledby="form-dialog-title" maxWidth="md">
      <DialogContent>
        <ValidatorForm onSubmit={onFilterSubmit} onError={() => null}>
          <Card sx={{ mt: 2 }}>
            <CardContent>
              <Grid container spacing={2}>
                <Grid item lg={6}>
                  <FormControl fullWidth>
                    <InputLabel id="maintenance-type-label">Maintenance Type</InputLabel>
                    <Select
                      labelId="maintenance-type-label"
                      id="maintenance-type"
                      name="maintenanceType"
                      value={filterValues.maintenanceType || ''}
                      label="Maintenance Type"
                      onChange={(e) => onFilterChange('maintenanceType', e.target.value)}
                    >
                      <MenuItem value="">All</MenuItem>
                      {maintenanceTypes.map((type) => (
                        <MenuItem key={type} value={type}>
                          {type}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item lg={6}>
                  <FormControl fullWidth>
                    <InputLabel id="year-label">Year</InputLabel>
                    <Select
                      labelId="year-label"
                      id="year"
                      name="year"
                      value={filterValues.year || ''}
                      label="Year"
                      onChange={(e) => onFilterChange('year', e.target.value)}
                    >
                      <MenuItem value="">All</MenuItem>
                      {Array.from({length: 10}, (_, i) => new Date().getFullYear() - i).map((year) => (
                        <MenuItem key={year} value={year}>
                          {year}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item lg={6}>
                  <FormControl fullWidth>
                    <InputLabel id="frequency-label">Period/Frequency</InputLabel>
                    <Select
                      labelId="frequency-label"
                      id="frequency"
                      name="frequency"
                      value={filterValues.frequency || ''}
                      label="Period/Frequency"
                      onChange={(e) => onFilterChange('frequency', e.target.value)}
                    >
                      <MenuItem value="">All</MenuItem>
                      <MenuItem value="Monthly">Monthly</MenuItem>
                      <MenuItem value="Quarterly">Quarterly</MenuItem>
                      <MenuItem value="Half Yearly">Half Yearly</MenuItem>
                      <MenuItem value="Yearly">Yearly</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <Grid container justifyContent="flex-end">
                    <Button
                      variant="outlined"
                      color="secondary"
                      onClick={onClose}
                      sx={{ mx: 0.5 }}
                    >
                      Cancel
                    </Button>
                    <LoadingButton 
                      color="primary" 
                      variant="contained" 
                      type="submit" 
                      loading={loading}
                    >
                     <Span sx={{ pl: 1, textTransform: 'capitalize' }}>Submit</Span>
                    </LoadingButton>
                  </Grid>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </ValidatorForm>
      </DialogContent>
    </Dialog>
  );
};

export default MaintenanceFilter;