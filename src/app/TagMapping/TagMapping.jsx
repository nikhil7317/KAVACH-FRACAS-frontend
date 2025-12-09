import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import axios from 'axios.js';
import { CircularProgress, useTheme } from '@mui/material';
import mapIconUrl from '../../assets/images/map_icon.png';
import shadowIconUrl from '../../assets/images/shadow.png'; 

const position = [15.395067, 77.868272];
const zoom = 15;

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: '/assets/images/map_icon.png',
  iconUrl: '/assets/images/map_icon.png',
  shadowUrl: '/assets/images/shadow.png',
});

const TagMapping = () => {
  const { palette } = useTheme();
  const [tagsData, setTagsData] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const serviceToken = JSON.parse(localStorage.getItem('token'));

  useEffect(() => {
    // Preload icon image first
    const img = new Image();
    img.src = mapIconUrl;
    img.onload = () => {
      // After icon loads, fetch tag data
      loadTagsOnlyOnce();
    };
  }, []);

  const loadTagsOnlyOnce = async () => {
    await getTagList();
    setIsLoaded(true); // data + icon both loaded
  };

  const getTagList = async () => {
    try {
      const response = await axios.get("/tag/", {
        headers: {
          Authorization: `Bearer ${serviceToken}`,
          "Content-Type": "application/json",
        },
      });

      if (response.data.status === "400" || response.data.status === undefined) {
        setTagsData([]);
      } else {
        const responseArray = response.data.data;

        const transformedResponse = responseArray
          .filter((item) => {
            const lat = parseFloat(item.latitude);
            const lng = parseFloat(item.longitude);
            const isValid = !isNaN(lat) && !isNaN(lng);
            if (!isValid) {
              console.warn("Skipping invalid coordinates for item:", item);
            }
            return isValid;
          })
          .map((item) => {
            const createTagIcon = (url, size = [12, 20]) => {
              return new L.Icon({
                iconUrl: url,
                iconSize: size,
                iconAnchor: [size[0] / 2, size[1]],
                popupAnchor: [0, -size[1] + 2],
                shadowUrl: shadowIconUrl,
                shadowSize: [30, 30],
                shadowAnchor: [10, 30],
              });
            };

            const tagIcon = createTagIcon(mapIconUrl, [12, 20]);

            return {
              position: [parseFloat(item.latitude), parseFloat(item.longitude)],
              icon: tagIcon,
              details: {
                tagNo: item?.tagNo || "N/A",
                roadNo: item?.roadNo || "N/A",
                zoneName: item?.station?.division?.zone?.name || "N/A",
                divisionName: item?.station?.division?.name || "N/A",
                stationName: item?.station?.name || "N/A",
                section: item?.section || "N/A",
                oem: item?.station?.firm?.name || "N/A",
              },
            };
          });

        setTagsData(transformedResponse);
      }
    } catch (error) {
      console.error("Error fetching tag data:", error);
    }
  };

  if (!isLoaded) {
    return (
      <div style={{ textAlign: 'center', paddingTop: 100 }}>
       <CircularProgress />
      </div>
    );
  }

  return (
    <div style={{ height: '100%', width: '100%' }}>
      <MapContainer
        center={position}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />

        {tagsData.map((tag, index) => (
          <Marker key={index} position={tag.position} icon={tag.icon}>
            <Popup>
              <strong>Tag No:</strong> {tag.details.tagNo}
              <br />
              <strong>Road No:</strong> {tag.details.roadNo}
              <br />
              <strong>Zone Name:</strong> {tag.details.zoneName}
              <br />
              <strong>Division Name:</strong> {tag.details.divisionName}
              <br />
              <strong>Station Name:</strong> {tag.details.stationName}
              <br />
              <strong>Section:</strong> {tag.details.section}
              <br />
              <strong>Section OEM:</strong>{' '}
              <small
                style={{
                  backgroundColor: '#f44336',
                  color: '#fff',
                  padding: '2px 8px',
                  borderRadius: '4px',
                }}
              >
                {tag.details.oem}
              </small>
              <br />
            </Popup>
          </Marker>
        ))}

        <ZoomControl position="bottomright" />
      </MapContainer>
    </div>
  );
};

export default TagMapping;
