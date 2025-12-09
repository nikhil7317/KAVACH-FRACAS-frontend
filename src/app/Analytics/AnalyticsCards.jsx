import {
  Button, Card, Fab, Grid, Icon, lighten, styled, useTheme, Dialog, Box, DialogContent,
  Table, TableCell, TableBody, TableRow, TableHead, TablePagination,
  Tooltip,
  CircularProgress, Avatar
} from '@mui/material';
import axios from 'axios.js';
import { useEffect, useState } from 'react';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import LockIcon from '@mui/icons-material/Lock';
import PersonIcon from '@mui/icons-material/Person';
import dayjs from 'dayjs'


const ContentBox = styled('div')(() => ({
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  alignItems: 'center'
}));
const StyledTable = styled(Table)(() => ({
  whiteSpace: 'pre',
  '& thead': {
    '& tr': { '& th': { paddingLeft: 0, paddingRight: 0 } }
  },
  '& tbody': {
    '& tr': { '& td': { paddingLeft: 0, textTransform: 'none' } }
  }
}));

const FabIcon = styled(Fab)(() => ({
  width: '44px !important',
  height: '44px !important',
  boxShadow: 'none !important'
}));

const H3 = styled('h7')(({ textcolor }) => ({
  margin: 0,
  color: textcolor,
  fontWeight: '500',
  marginLeft: '12px'
}));

const H1 = styled('h5')(({ theme }) => ({
  margin: 0,
  flexGrow: 1,
  color: theme.palette.text.secondary
}));

const Span = styled('span')(({ textcolor }) => ({
  fontSize: '13px',
  color: textcolor,
  marginLeft: '4px'
}));


const IconBox = styled('div')(() => ({
  width: 16,
  height: 16,
  color: '#fff',
  display: 'flex',
  overflow: 'hidden',
  borderRadius: '300px ',
  justifyContent: 'center',
  '& .icon': { fontSize: '14px' }
}));

const AnalyticsCards = () => {
  const { palette } = useTheme();
  const textError = palette.error.main;
  const bgError = lighten(palette.error.main, 0.85);
  const[data,setData]=useState([]);
  const serviceToken = JSON.parse(localStorage.getItem('token'));
  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = serviceToken;
        const response = await axios.get('/analysis/getAvgDaysTakenToCloseByFirm', {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        //console.log("Analysis data", response.data.data);
        setData(response?.data?.data);
      } catch (error) {
        console.error('Error:', error.message);
      }
    };

    fetchData();
  }, []); // Empty dependency array means this useEffect runs once after initial render

  const getImageUrl = (firmName) => {
    switch (firmName) {
      case 'HBL':
        return '/assets/images/hbl_logo.png';
      case 'Kernex':
        return '/assets/images/kernex_logo.jpeg';
      case 'Medha':
        return '/assets/images/medha_logo.png';
      case 'GGT':
        return '/assets/images/ggt_logo.png';
      default:
        return '/assets/images/indian_railway.png';
    }
  };

  return (
    <>
      <Box>
        <Grid container spacing={3} sx={{ mb: 3 }}>
        {
            data?.map((item, index) => ( 
              <Grid item xs={12} md={3}>
                <Card elevation={3} sx={{ p: 2 }}>
                  <ContentBox>
                    <H3 sx={{ marginLeft: 0 }}>Avg. Closing Time </H3>
                    <img src={getImageUrl(item?.firm?.name)} alt={item?.firm?.name} width="60px" height="30px" />
                  </ContentBox>
                  <ContentBox sx={{ pt: 2 }}>
                    <H1 style={{ color: 'grey' }}>{item?.avgDays} <span style={{fontSize: "15px", color: "darkolivegreen"}}>days</span></H1>
                    <H3>{item?.firm?.name}</H3>
                  </ContentBox>
                </Card>
              </Grid>
            ))
          }
        </Grid>
    
      </Box>

    </>
  );
};

export default AnalyticsCards;
