import { Fragment } from 'react';
import Scrollbar from 'react-perfect-scrollbar';
import { styled } from '@mui/material';
import { MatxVerticalNav } from 'app/components';
import useSettings from 'app/hooks/useSettings';
import HelpSupport from './HelpSupport';

// import { navigations } from 'app/navigations';

const StyledScrollBar = styled(Scrollbar)(() => ({
  paddingLeft: '1rem',
  paddingRight: '1rem',
  position: 'relative'
}));

const SideNavMobile = styled('div')(({ theme }) => ({
  position: 'fixed',
  top: 0,
  left: 0,
  bottom: 0,
  right: 0,
  width: '100vw',
  background: 'rgba(0, 0, 0, 0.54)',
  zIndex: -1,
  [theme.breakpoints.up('lg')]: { display: 'none' }
}));

const Sidenav = ({ children }) => {
  const { settings, updateSettings } = useSettings();

  const updateSidebarMode = (sidebarSettings) => {

    let activeLayoutSettingsName = settings.activeLayout + 'Settings';
    let activeLayoutSettings = settings[activeLayoutSettingsName];

    updateSettings({
      ...settings,
      [activeLayoutSettingsName]: {
        ...activeLayoutSettings,
        leftSidebar: {
          ...activeLayoutSettings.leftSidebar,
          ...sidebarSettings
        }
      }
    });
  };

  const sessionData = JSON.parse(localStorage.getItem('sessionData'));

  const getRoutes = () => {
    const dynamicRoutes = [];

    if (sessionData === null) {
    } else {

      if (sessionData.role?.name === 'ROLE_SUPER_ADMIN' || sessionData.role?.name === 'ROLE_SUPER_USER' || sessionData.role?.name === 'ROLE_ZONE') {
        dynamicRoutes.push(

          { label: 'Dashboard', type: 'label' },
          // { name: 'Kavach Dashboard', path: '/KavachDashboard', icon: 'dashboard' },
          { name: 'Incident Dashboard', path: '/IncidentDashboard', icon: 'dashboard' },

          // {
          //   name: 'Analysis Reports',
          //   icon: 'analytics',
          //   children: [
          //     { name: 'Desirable Braking Report', path: '/DesirableBrakingReport', iconText: 'A' },
          //     { name: 'Incident Clousre Report', path: '/IncidentClousreReport', iconText: 'B' },
          //     { name: 'OEM Report', path: '/OemReport', iconText: 'C' },
          //     { name: 'Loco Based Repeated \nIncident Report', path: '/LocoBasedRepeatedIncidentReport', iconText: 'D' },
          //     { name: 'OEM Based Repeated \nIncident Report', path: '/OemBasedRepeatedIncidentReport', iconText: 'E' },
          //     { name: 'OEM Clousre Report', path: '/Analytics', iconText: 'F' },
          //   ]
          // },

          { label: 'Reports', type: 'label' },

          { name: 'Incidents Report', path: '/incident', icon: 'report_problem' },

          // { name: 'Incident Tickets Report', path: '/incidentTicketReport', icon: 'assignment_late' },

          // {
          //   name: 'Major Incident Contributions',
          //   icon: 'settings',
          //   children: [
          //     { name: 'Loco', path: '/LocoRepeatedIncidents', iconText: 'A' },

          //     { name: 'Station', path: '/StationIncidentReport', iconText: 'B' },
          //   ]
          // },
          
          { name: 'Open Tickets Report', path: '/OpenIncidentTicketsReport', icon: 'assignment_late' },

          { name: 'Repeated Incidents Report', path: '/repeatedIncidentsReport', icon: 'sync_problem' },
         


          // { name: 'Incident Closure Report', path: '/IncidentClosureReport', icon: 'running_with_errors' },

          { name: 'OEM Reports', path: '/oemreports', icon: 'pie_chart' },

          // { label: 'Failure Detail', type: 'label' },
          // { name: 'Asset Failure Details', path: '/failureDetails', icon: 'dashboard' },

          { label: 'CMS', type: 'label' },
          { name: 'CMS ABN Dashboard', path: '/CMSIncident', icon: 'dashboard' },
          { name: 'CMS ABNs Report', path: '/CMSABN', icon: 'contact_emergency' },

          { label: 'Performance Report', type: 'label' },
          { name: 'Overall Performance Report', path: '/monthlyreport', icon: 'dashboard' },

          { label: 'Kavach NMS Integration', type: 'label' },
          { name: 'NMS Incidents', path: '/nmmsincident', icon: 'report_problem' },

          { name: 'Kavach Loco Movement', path: '/LocoMovement', icon: 'integration_instructions' },

          { label: 'NMS', type: 'label' },
          { name: 'NMS Dashboard', path: '/NMSDashboard', icon: 'report_problem' },

          // { name: 'Fault Packet Live', path: '/FaultPacket', icon: 'dataset_linked' },

          // { name: 'Fault Packet Report', path: '/FaultPacketReport', icon: 'dataset_linked' },

          // { name: 'Loco Movement Live', path: '/LocoMovement', icon: 'integration_instructions' },

          // { name: 'Loco Movement Report', path: '/LocoMovementReport', icon: 'integration_instructions' },

          // { name: 'Stationary Packet Report', path: '/StationaryPacketReport', icon: 'dataset_linked' },
          { name: 'Station NMS Status', path: '/StationStatus', icon: 'dataset_linked' },
          { name: 'Running Loco Status', path: '/LocoStatus', icon: 'railway_alert' },
          // { name: 'Trip Detail', path: '/tripdetail', icon: 'dataset_linked' },

          { label: 'Kavach Assets & Maintenance', type: 'label' },
          { name: 'Station Kavach Maintenance', path: '/StcasList', icon: 'engineering' },
          { name: 'Kavach Tower Details', path: '/AssetList', icon: 'engineering' },
          // { name: 'Asset Failure Details', path: '/failureDetails', icon: 'dashboard' },

          { name: 'GIS Tower Mapping', path: '/gisMapping', icon: 'room' },
          { name: 'Tag Details', path: '/taglist', icon: 'dataset_linked' },
          { name: 'GIS Tag Mapping', path: '/tagMapping', icon: 'room' },

          { label: 'Others', type: 'label' },
          { name: 'Users', path: '/users', icon: 'group' },
          {
            name: 'Configuration',
            icon: 'settings',
            children: [
              // { name: 'RoleList', path: '/rolelist', icon: 'account_balance_wallet' },
              { name: 'Designation', path: '/designationlist', iconText: 'A' },
              { name: 'Division', path: '/divisionlist', iconText: 'B' },
              { name: 'Station', path: '/stationlist', iconText: 'C' },
              { name: 'Firm', path: '/firmlist', iconText: 'D' },
              { name: 'Loco', path: '/locolist', iconText: 'E' },
              { name: 'Loco Type', path: '/locotypelist', iconText: 'F' },
              { name: 'Shed', path: '/shedlist', iconText: 'G' },
              { name: 'Category', path: '/categorylist', iconText: 'H' },
              { name: 'Sub Category', path: '/subcategory', iconText: 'I' },
              { name: 'Failure Category', path: '/failuresubcategory', iconText: 'J' },
              { name: 'Failure Sub Category', path: '/failurecategory', iconText: 'K' },
              

            ]
          },
        );
      } else if (sessionData.role.name === 'ROLE_DIVISION') {
        dynamicRoutes.push(

          { label: 'Dashboard', type: 'label' },
          { name: 'Incident Dashboard', path: '/IncidentDashboard', icon: 'dashboard' },
          { name: 'Incidents Report', path: '/incident', icon: 'report_problem' },
          { name: 'Incident Tickets Report', path: '/incidentTicketReport', icon: 'assignment_late' },
          { name: 'Repeated Incidents Report', path: '/repeatedIncidentsReport', icon: 'sync_problem' },

          { label: 'CMS', type: 'label' },
          { name: 'CMS Abnormalities', path: '/CMSABN', icon: 'contact_emergency' },
          { label: 'Kavach NMS Integration', type: 'label' }, 

          { name: 'NMS Incidents', path: '/nmmsincident', icon: 'report_problem' },

          // { name: 'Kavach Loco Movement', path: '/LocoMovement', icon: 'integration_instructions' },

          // { name: 'Fault Packet Live', path: '/FaultPacket', icon: 'dataset_linked' },

          // { name: 'Fault Packet Report', path: '/FaultPacketReport', icon: 'dataset_linked' },

          // { name: 'Loco Movement Live', path: '/LocoMovement', icon: 'integration_instructions' },

          // { name: 'Loco Movement Report', path: '/LocoMovementReport', icon: 'integration_instructions' },

          // { name: 'Stationary Packet Report', path: '/StationaryPacketReport', icon: 'dataset_linked' },
          { name: 'Station NMS Status', path: '/StationStatus', icon: 'dataset_linked' },
          { name: 'Running Loco Status', path: '/LocoStatus', icon: 'railway_alert' },
          // { name: 'Trip Detail', path: '/tripdetail', icon: 'dataset_linked' },
          // { label: 'Kavach Assets & Maintenance', type: 'label' },
          // { name: 'Station Kavach Maintenance', path: '/StcasList', icon: 'engineering' },

          {
            name: 'Configuration',
            icon: 'settings',
            children: [
              { name: 'RoleList', path: '/rolelist', icon: 'account_balance_wallet' },
              { name: 'Designation', path: '/designationlist', iconText: 'A' },
              { name: 'Division', path: '/divisionlist', iconText: 'B' },
              { name: 'Station', path: '/stationlist', iconText: 'C' },
              { name: 'Firm', path: '/firmlist', iconText: 'D' },
              { name: 'Loco', path: '/locolist', iconText: 'E' },
              { name: 'Loco Type', path: '/locotypelist', iconText: 'F' },
              { name: 'Shed', path: '/shedlist', iconText: 'G' },
              { name: 'Category', path: '/categorylist', iconText: 'H' },
              { name: 'Sub Category', path: '/subcategory', iconText: 'I' },


              { name: 'Failure Category', path: '/failuresubcategory', iconText: 'J' },
              { name: 'Failure Sub Category', path: '/failurecategory', iconText: 'K' },
              
            ]
          },
        );
      } else if (sessionData.role.name === 'ROLE_OEM') {

        dynamicRoutes.push(

          { label: 'Dashboard', type: 'label' },
          { name: 'Incident Dashboard', path: '/OEMIncidentDashboard', icon: 'dashboard' },
          { label: 'Reports', type: 'label' },
          { name: 'Incidents Report', path: '/incident', icon: 'report_problem' },
          { label: 'Kavach Assets & Maintenance', type: 'label' },
          { name: 'Station Kavach Maintenance', path: '/StcasList', icon: 'engineering' },
          
        );

      }
    }
    return dynamicRoutes;
  };

  const navigations = [...getRoutes()];

  return (
    <Fragment>
      <StyledScrollBar options={{ suppressScrollX: true }}>
        {children}
        <MatxVerticalNav items={navigations} />
      </StyledScrollBar>

      <SideNavMobile onClick={() => updateSidebarMode({ mode: 'close' })} />

      <HelpSupport />
    </Fragment>
  );
};
export default Sidenav;
