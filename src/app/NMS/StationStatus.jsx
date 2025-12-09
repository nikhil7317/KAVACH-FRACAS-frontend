import React, { useState, useEffect } from 'react';
import {
  Card,
  Grid,
  Select,
  FormControl,
  MenuItem,
  Box,
  Typography,
  TextField,
  InputAdornment,
  CircularProgress,
  Tooltip,
  Divider
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import Autocomplete from '@mui/material/Autocomplete';
import axios from 'axios.js';
import { formatYYMMDDDateTime } from 'app/utils/dateUtlis';
import OnlineIcon from '@mui/icons-material/CheckCircleOutline';
import OfflineIcon from '@mui/icons-material/HighlightOff';



// const StationOverview = ({ stations, selectedDivision }) => {
//   const stationsPerCol = 15;
//   const divisionOrder = ['HYB', 'SC', 'NED', 'GTL'];

//   // Only show the selected division or all
//   const divisionsToShow =
//     selectedDivision?.code === 'All'
//       ? divisionOrder
//       : divisionOrder.filter((div) => div === selectedDivision?.code);

//   // Group & sort stations
//   const stationsByDivision = {};
//   divisionsToShow.forEach((div) => {
//     stationsByDivision[div] =
//       (stations.filter((s) => s.division?.code === div) || []).sort();
//   });

//   // Calculate division -> column span
//   const divisionColumnSpans = {};
//   divisionsToShow.forEach((div) => {
//     divisionColumnSpans[div] = Math.ceil(stationsByDivision[div].length / stationsPerCol);
//   });

//   // Calculate stats for header card
//   const divisionStats = {};
//   divisionsToShow.forEach((div) => {
//     const online = stationsByDivision[div].filter((s) => s.status === 'ONLINE').length;
//     const offline = stationsByDivision[div].filter((s) => s.status === 'OFFLINE').length;
//     divisionStats[div] = { online, offline };
//   });

//   return (
//     <Grid container spacing={0.5} alignItems="stretch">
//       {divisionsToShow.map((div) => {
//         let span = divisionColumnSpans[div];
//         if (div === 'GTL') span = span + 1;

//         const divStations = stationsByDivision[div];

//         // Split stations into columns of 15
//         const divisionColumns = [];
//         if (div === "GTL" && divStations.length === 7) {
//           divisionColumns.push(divStations.slice(0, 4));
//           divisionColumns.push(divStations.slice(4));
//         } else {
//           for (let i = 0; i < divStations.length; i += stationsPerCol) {
//             divisionColumns.push(divStations.slice(i, i + stationsPerCol));
//           }
//         }

//         return (
//           <Grid
//             container
//             item
//             xs={span}
//             key={div}
//             direction="column"
//             alignItems="stretch"
//             sx={{ minWidth: 180 }} // ✅ fix minimum width
//           >
//             {/* Division Header */}
//             <Grid item>
//               <Card
//                 sx={{
//                   p: 1,
//                   borderRadius: 1,
//                   backgroundColor: 'rgba(255, 255, 255, 0.9)',
//                   boxShadow: '0 4px 16px 0 rgba(31, 38, 135, 0.15)',
//                   border: 1,
//                   borderColor: 'divider',
//                   mb: 0.5,
//                   height: '100%',
//                 }}
//               >
//                 <Typography
//                   variant="subtitle1"
//                   sx={{ fontWeight: 'bold', mb: 0.5, textAlign: 'center' }}
//                 >
//                   {div}
//                 </Typography>
//                 <Divider sx={{ mb: 0.5 }} />
//                 <Box
//                   sx={{
//                     display: 'flex',
//                     justifyContent: 'space-between',
//                     alignItems: 'center',
//                     mb: 0.5,
//                   }}
//                 >
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                     <OnlineIcon sx={{ color: '#4caf50', fontSize: 'small' }} />
//                     <Typography
//                       variant="body2"
//                       sx={{ color: '#4caf50', fontWeight: 'bold' }}
//                     >
//                       Online: {divisionStats[div].online}
//                     </Typography>
//                   </Box>
//                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
//                     <OfflineIcon sx={{ color: '#f44336', fontSize: 'small' }} />
//                     <Typography
//                       variant="body2"
//                       sx={{ color: '#f44336', fontWeight: 'bold' }}
//                     >
//                       Offline: {divisionStats[div].offline}
//                     </Typography>
//                   </Box>
//                 </Box>
//                 <Divider sx={{ mb: 0.5 }} />
//                 <Typography
//                   variant="body2"
//                   sx={{ fontWeight: 'bold', textAlign: 'center' }}
//                 >
//                   Total: {divisionStats[div].online + divisionStats[div].offline}
//                 </Typography>
//               </Card>
//             </Grid>

//             {/* Division Stations */}
//             {/* <Grid container spacing={0.5} sx={{ flex: 1 }}>
//               {divStations.length === 0 ? (
//                 <Card
//                   sx={{
//                     p: 1,
//                     textAlign: 'center',
//                     width: '95%',
//                     mx: 'auto',
//                     backgroundColor: '#fafafa',
//                   }}
//                 >
//                   <Typography variant="caption" color="textSecondary">
//                     No Stations
//                   </Typography>
//                 </Card>
//               ) : (
//                 divisionColumns.map((colStations, idx) => (
//                   <Grid item xs key={idx}>
//                     {colStations.map((station) => (
//                       <Tooltip
//                         key={station.station?.code || station.id}
//                         title={
//                           <>
//                             <Typography variant="body2" sx={{ fontSize: '0.6rem' }}>
//                               {station.station?.name || 'No Name Available'}
//                             </Typography>
//                             {station.status === 'OFFLINE' && (
//                               <Typography variant="caption" sx={{ fontSize: '0.5rem' }}>
//                                 Last Packet: {formatYYMMDDDateTime(station.at_date)}
//                               </Typography>
//                             )}
//                           </>
//                         }
//                         arrow
//                       >
//                         <Card
//                           sx={{
//                             p: 0.3,
//                             mb: 0.3,
//                             borderRadius: 0.5,
//                             backgroundColor:
//                               station.status === 'ONLINE'
//                                 ? 'rgba(232, 245, 233, 0.85)'
//                                 : 'rgba(255, 235, 238, 0.85)',
//                             border: 1,
//                             borderColor:
//                               station.status === 'ONLINE' ? 'success.light' : 'error.light',
//                             minHeight: 22,
//                             width: '95%', // ✅ fix width
//                             mx: 'auto',
//                           }}
//                         >
//                           <Box
//                             sx={{
//                               display: 'flex',
//                               justifyContent: 'space-between',
//                               alignItems: 'center',
//                             }}
//                           >
//                             <Typography
//                               variant="body2"
//                               sx={{
//                                 fontWeight: 'bold',
//                                 fontSize: '0.65rem',
//                               }}
//                             >
//                               {station.station?.code || station.code}
//                             </Typography>
//                             <Box
//                               sx={{
//                                 display: 'flex',
//                                 alignItems: 'center',
//                                 gap: 0.2,
//                                 backgroundColor:
//                                   station.status === 'ONLINE' ? '#4caf50' : '#f44336',
//                                 px: 0.3,
//                                 py: 0.1,
//                                 borderRadius: 2,
//                               }}
//                             >
//                               <Box
//                                 sx={{
//                                   width: 2.5,
//                                   height: 2.5,
//                                   borderRadius: '50%',
//                                   backgroundColor: '#fff',
//                                   animation:
//                                     station.status === 'ONLINE' ? 'pulse 2s infinite' : 'none',
//                                   '@keyframes pulse': {
//                                     '0%': { opacity: 1 },
//                                     '50%': { opacity: 0.4 },
//                                     '100%': { opacity: 1 },
//                                   },
//                                 }}
//                               />
//                               <Typography
//                                 variant="caption"
//                                 sx={{
//                                   color: '#fff',
//                                   fontWeight: 'medium',
//                                   fontSize: '0.4rem',
//                                 }}
//                               >
//                                 {station.status}
//                               </Typography>
//                             </Box>
//                           </Box>
//                         </Card>
//                       </Tooltip>
//                     ))}
//                   </Grid>
//                 ))
//               )}
//             </Grid> */}
//             <Grid container spacing={0.5} sx={{ flex: 1 }}>
//               {divStations.length === 0 ? (
//                 <Card
//                   sx={{
//                     p: 1,
//                     textAlign: 'center',
//                     width: '95%',
//                     mx: 'auto',
//                     backgroundColor: '#fafafa',
//                   }}
//                 >
//                   <Typography variant="caption" color="textSecondary">
//                     No Stations
//                   </Typography>
//                 </Card>
//               ) : (
//                 divisionColumns.map((colStations, idx) => {
//                   const emptySlots = stationsPerCol - colStations.length;
//                   return (
//                     <Grid
//                       item
//                       xs
//                       key={idx}
//                       sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}
//                     >
//                       {colStations.map((station) => (
//                         <Tooltip
//                           key={station.station?.code || station.id}
//                           title={
//                             <>
//                               <Typography variant="body2" sx={{ fontSize: '0.6rem' }}>
//                                 {station.station?.name || 'No Name Available'}
//                               </Typography>
//                               <Typography variant="caption" sx={{ fontSize: '0.5rem' }}>
//                                 Last Packet:{' '}
//                                 {station.at_date ? formatYYMMDDDateTime(station.at_date) : 'No Data'}
//                               </Typography>
//                             </>
//                           }
//                           arrow
//                         >
//                           <Card
//                             sx={{
//                               p: 0.3,
//                               mb: 0.3,
//                               borderRadius: 0.5,
//                               backgroundColor:
//                                 station.status === 'ONLINE'
//                                   ? 'rgba(232, 245, 233, 0.85)'
//                                   : 'rgba(255, 235, 238, 0.85)',
//                               border: 1,
//                               borderColor:
//                                 station.status === 'ONLINE' ? 'success.light' : 'error.light',
//                               minHeight: 22,
//                               width: '95%',
//                               mx: 'auto',
//                             }}
//                           >
//                             <Box
//                               sx={{
//                                 display: 'flex',
//                                 justifyContent: 'space-between',
//                                 alignItems: 'center',
//                               }}
//                             >
//                               <Typography
//                                 variant="body2"
//                                 sx={{
//                                   fontWeight: 'bold',
//                                   fontSize: '0.65rem',
//                                 }}
//                               >
//                                 {station.station?.code || station.code}
//                               </Typography>
//                               <Box
//                                 sx={{
//                                   display: 'flex',
//                                   alignItems: 'center',
//                                   gap: 0.2,
//                                   backgroundColor:
//                                     station.status === 'ONLINE' ? '#4caf50' : '#f44336',
//                                   px: 0.3,
//                                   py: 0.1,
//                                   borderRadius: 2,
//                                 }}
//                               >
//                                 <Box
//                                   sx={{
//                                     width: 2.5,
//                                     height: 2.5,
//                                     borderRadius: '50%',
//                                     backgroundColor: '#fff',
//                                     animation:
//                                       station.status === 'ONLINE' ? 'pulse 2s infinite' : 'none',
//                                     '@keyframes pulse': {
//                                       '0%': { opacity: 1 },
//                                       '50%': { opacity: 0.4 },
//                                       '100%': { opacity: 1 },
//                                     },
//                                   }}
//                                 />
//                                 <Typography
//                                   variant="caption"
//                                   sx={{
//                                     color: '#fff',
//                                     fontWeight: 'medium',
//                                     fontSize: '0.4rem',
//                                   }}
//                                 >
//                                   {station.status}
//                                 </Typography>
//                               </Box>
//                             </Box>
//                           </Card>
//                         </Tooltip>

//                       ))}

//                       {/* Single Box for remaining empty space */}
//                       {emptySlots > 0 && (
//                         <Box
//                           sx={{
//                             flex: 1,
//                             backgroundColor: 'rgba(101, 166, 121, 0.08)', // light grey
//                             borderRadius: 0.5,
//                             width: '95%',
//                             mx: 'auto',
//                           }}
//                         />
//                       )}
//                     </Grid>
//                   );
//                 })
//               )}
//             </Grid>

//           </Grid>
//         );
//       })}
//     </Grid>
//   );
// };

const StationOverview = ({ stations, selectedDivision, searchTerm }) => {
  const stationsPerCol = 15;
  const divisionOrder = ['HYB', 'SC', 'NED', 'GTL'];

  // Only show the selected division or all
  const divisionsToShow =
    selectedDivision?.code === 'All'
      ? divisionOrder
      : divisionOrder.filter((div) => div === selectedDivision?.code);

  // Group & sort stations per division
  const stationsByDivision = {};
  divisionsToShow.forEach((div) => {
    // Filter stations by division first
    let divStations = stations.filter((s) => s.division?.code === div) || [];

    // If search term exists, filter stations by search term (name or code)
    if (searchTerm && searchTerm.trim() !== '') {
      const term = searchTerm.trim().toLowerCase();
      divStations = divStations.filter(
        (s) =>
          (s.station?.name?.toLowerCase().includes(term) || false) ||
          (s.station?.code?.toLowerCase().includes(term) || false)
      );
    }

    stationsByDivision[div] = divStations.sort();
  });

  // Calculate division -> column span
  const divisionColumnSpans = {};
  divisionsToShow.forEach((div) => {
    divisionColumnSpans[div] = Math.ceil(stationsByDivision[div].length / stationsPerCol);
  });

  // Calculate stats for header card
  const divisionStats = {};
  divisionsToShow.forEach((div) => {
    const online = stationsByDivision[div].filter((s) => s.status === 'ONLINE').length;
    const offline = stationsByDivision[div].filter((s) => s.status === 'OFFLINE').length;
    divisionStats[div] = { online, offline };
  });

  return (
    <Grid container spacing={0.5} alignItems="stretch">
      {divisionsToShow.map((div) => {
        const divStations = stationsByDivision[div];

        // Skip divisions with no matching stations
        if (divStations.length === 0) return null;

        let span = divisionColumnSpans[div];
        if (div === 'GTL') span = span + 1;

        // Split stations into columns of 15
        const divisionColumns = [];
        if (div === "GTL" && divStations.length === 7) {
          divisionColumns.push(divStations.slice(0, 4));
          divisionColumns.push(divStations.slice(4));
        } else {
          for (let i = 0; i < divStations.length; i += stationsPerCol) {
            divisionColumns.push(divStations.slice(i, i + stationsPerCol));
          }
        }

        return (
          <Grid
            container
            item
            xs={span}
            key={div}
            direction="column"
            alignItems="stretch"
            sx={{ minWidth: 180 }}
          >
            {/* Division Header */}
            <Grid item>
              <Card
                sx={{
                  p: 1,
                  borderRadius: 1,
                  backgroundColor: 'rgba(255, 255, 255, 0.9)',
                  boxShadow: '0 4px 16px 0 rgba(31, 38, 135, 0.15)',
                  border: 1,
                  borderColor: 'divider',
                  mb: 0.5,
                  height: '100%',
                }}
              >
                <Typography
                  variant="subtitle1"
                  sx={{ fontWeight: 'bold', mb: 0.5, textAlign: 'center' }}
                >
                  {div}
                </Typography>
                <Divider sx={{ mb: 0.5 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <OnlineIcon sx={{ color: '#4caf50', fontSize: 'small' }} />
                    <Typography variant="body2" sx={{ color: '#4caf50', fontWeight: 'bold' }}>
                      Online: {divisionStats[div].online}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <OfflineIcon sx={{ color: '#f44336', fontSize: 'small' }} />
                    <Typography variant="body2" sx={{ color: '#f44336', fontWeight: 'bold' }}>
                      Offline: {divisionStats[div].offline}
                    </Typography>
                  </Box>
                </Box>
                <Divider sx={{ mb: 0.5 }} />
                <Typography variant="body2" sx={{ fontWeight: 'bold', textAlign: 'center' }}>
                  Total: {divisionStats[div].online + divisionStats[div].offline}
                </Typography>
              </Card>
            </Grid>

            {/* Division Stations */}
            <Grid container spacing={0.5} sx={{ flex: 1 }}>
              {divisionColumns.map((colStations, idx) => {
                const emptySlots = stationsPerCol - colStations.length;
                return (
                  <Grid
                    item
                    xs
                    key={idx}
                    sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}
                  >
                    {colStations.map((station) => (
                      <Tooltip
                        key={station.station?.code || station.id}
                        title={
                          <>
                            <Typography variant="body2" sx={{ fontSize: '0.6rem' }}>
                              {station.station?.name || 'No Name Available'}
                            </Typography>
                            <Typography variant="caption" sx={{ fontSize: '0.5rem' }}>
                              Last Packet:{' '}
                              {station.at_date ? formatYYMMDDDateTime(station.at_date) : 'No Data'}
                            </Typography>
                          </>
                        }
                        arrow
                      >
                        <Card
                          sx={{
                            p: 0.3,
                            mb: 0.3,
                            borderRadius: 0.5,
                            backgroundColor:
                              station.status === 'ONLINE'
                                ? 'rgba(232, 245, 233, 0.85)'
                                : 'rgba(255, 235, 238, 0.85)',
                            border: 1,
                            borderColor:
                              station.status === 'ONLINE' ? 'success.light' : 'error.light',
                            minHeight: 22,
                            width: '95%',
                            mx: 'auto',
                          }}
                        >
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <Typography
                              variant="body2"
                              sx={{ fontWeight: 'bold', fontSize: '0.65rem' }}
                            >
                              {station.station?.code || station.code}
                            </Typography>
                            <Box
                              sx={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 0.2,
                                backgroundColor: station.status === 'ONLINE' ? '#4caf50' : '#f44336',
                                px: 0.3,
                                py: 0.1,
                                borderRadius: 2,
                              }}
                            >
                              <Box
                                sx={{
                                  width: 2.5,
                                  height: 2.5,
                                  borderRadius: '50%',
                                  backgroundColor: '#fff',
                                  animation: station.status === 'ONLINE' ? 'pulse 2s infinite' : 'none',
                                  '@keyframes pulse': {
                                    '0%': { opacity: 1 },
                                    '50%': { opacity: 0.4 },
                                    '100%': { opacity: 1 },
                                  },
                                }}
                              />
                              <Typography variant="caption" sx={{ color: '#fff', fontWeight: 'medium', fontSize: '0.4rem' }}>
                                {station.status}
                              </Typography>
                            </Box>
                          </Box>
                        </Card>
                      </Tooltip>
                    ))}

                    {emptySlots > 0 && (
                      <Box
                        sx={{
                          flex: 1,
                          backgroundColor: 'rgba(101, 166, 121, 0.08)',
                          borderRadius: 0.5,
                          width: '95%',
                          mx: 'auto',
                        }}
                      />
                    )}
                  </Grid>
                );
              })}
            </Grid>
          </Grid>
        );
      })}
    </Grid>
  );
};

const StationStatus = () => {
  const [stations, setStations] = useState([]);
  const [zones, setZones] = useState([]);
  const [divisions, setDivisions] = useState([]);
  const [selectedZone, setSelectedZone] = useState({ id: 10, code: 'SCR' });
  const [selectedDivision, setSelectedDivision] = useState({ id: 0, code: 'All' });
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  useEffect(() => {
    const fetchZones = async () => {
      try {
        const response = await axios.get('/zone/', {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            'Content-Type': 'application/json'
          }
        });
        setZones([{ id: 0, code: 'All' }, ...response.data.data]);
      } catch (error) {
        console.error('Error fetching zones:', error);
      }
    };
    fetchZones();
  }, [serviceToken]);

  useEffect(() => {
    const fetchDivisions = async () => {
      if (selectedZone.id !== 0) {
        try {
          const response = await axios.get(`/division/getAllDivisionByZone/${selectedZone.id}`, {
            headers: {
              Authorization: `Bearer ${serviceToken}`,
              'Content-Type': 'application/json'
            }
          });
          setDivisions([{ id: 0, code: 'All' }, ...response.data.data]);
        } catch (error) {
          console.error('Error fetching divisions:', error);
        }
      } else {
        setDivisions([{ id: 0, code: 'All' }]);
      }
    };
    fetchDivisions();
  }, [selectedZone, serviceToken]);

  useEffect(() => {
    const fetchStationStatus = async (isManual = false) => {
      if (isManual) setLoading(true);
      try {
        const response = await axios.get('/nmsStationStatus/filter', {
          headers: {
            Authorization: `Bearer ${serviceToken}`,
            'Content-Type': 'application/json'
          },
          params: {
            zoneId: selectedZone.id,
            divisionId: selectedDivision.id,
            status: statusFilter === 'All' ? '' : statusFilter.toLowerCase(),
            searchQuery: searchTerm
          }
        });

        const divisionWiseStations = response.data.data.map((div) => ({
          divCode: div.divCode,
          stations: div.nmsStationStatusList || []
        }));

        const flatStations = divisionWiseStations.flatMap((div) => div.stations);

        setStations(flatStations);
      } catch (error) {
        console.error('Error fetching station status:', error);
      } finally {
        if (isManual) setLoading(false);
      }
    };

    fetchStationStatus(true);
    const intervalId = setInterval(() => fetchStationStatus(false), 5000);
    return () => clearInterval(intervalId);
  }, [selectedZone, selectedDivision, statusFilter, searchTerm, serviceToken]);

  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          mb: 3,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}
      >
        <TextField
          placeholder="Search by station name, code, firm, IP, port, or division..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          variant="outlined"
          size="small"
          sx={{ minWidth: 300 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />

        <Box sx={{ display: 'flex', gap: 2 }}>
          <Autocomplete
            options={zones}
            getOptionLabel={(option) => option.code}
            value={selectedZone}
            disabled
            onChange={(event, newValue) =>
              setSelectedZone(newValue || { id: 0, code: 'All' })
            }
            renderInput={(params) => (
              <TextField {...params} label="Zone" variant="outlined" size="small" />
            )}
            sx={{ minWidth: 200 }}
          />

          <Autocomplete
            options={divisions}
            getOptionLabel={(option) => option.code}
            value={selectedDivision}
            onChange={(event, newValue) =>
              setSelectedDivision(newValue || { id: 0, code: 'All' })
            }
            renderInput={(params) => (
              <TextField {...params} label="Division" variant="outlined" size="small" />
            )}
            sx={{ minWidth: 200 }}
          />

          <FormControl sx={{ minWidth: 200 }}>
            <Select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              displayEmpty
              size="small"
            >
              <MenuItem value="All">All</MenuItem>
              <MenuItem value="ONLINE">Online</MenuItem>
              <MenuItem value="OFFLINE">Offline</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Box>

      {loading ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '50vh'
          }}
        >
          <CircularProgress />
        </Box>
      ) : stations.length === 0 ? (
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            height: '50vh'
          }}
        >
          <Typography variant="h6" color="textSecondary">
            No data available
          </Typography>
        </Box>
      ) : (
        <StationOverview stations={stations} selectedDivision={selectedDivision} />
      )}
    </Box>
  );
};

export default StationStatus;
