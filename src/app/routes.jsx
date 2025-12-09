import { lazy } from 'react';
import { Navigate } from 'react-router-dom';
import AuthGuard from './auth/AuthGuard';
import { authRoles } from './auth/authRoles';
import Loadable from './components/Loadable';
import MatxLayout from './components/MatxLayout/MatxLayout';
import materialRoutes from 'app/views/material-kit/MaterialRoutes';
import RootCauseSubCategoryList from './RootCauseSubCategory/RootCauseSubCategoryList';
import IncidentTicketList from './IncidentTicket/IncidentTicketList';
import RepeatedIncidentsReport from './Reports/RepeatedIncidentsReport/RepeatedIncidentsReport';
import StationaryPacketReport from './NMS/StationaryPacketReport';
import StationStatus from './NMS/StationStatus';
import LocoStatus from './NMS/LocoStatus';
import TripDetail from './TripDetail/TripDetail';
import TagMapping from './TagMapping/TagMapping';
import { element } from 'prop-types';
import NMSDashboard from './NMS/NMSDashboard';
// import TagList from './Tag/TagList';
// import ConfigurationRoutes from 'app/views/configuration/ConfigurationRoutes';

// session pages
const NotFound = Loadable(lazy(() => import('app/views/sessions/NotFound')));
const JwtLogin = Loadable(lazy(() => import('app/views/sessions/JwtLogin')));
const JwtRegister = Loadable(lazy(() => import('app/views/sessions/JwtRegister')));
const ForgotPassword = Loadable(lazy(() => import('app/views/sessions/ForgotPassword')));
const ResetPassword = Loadable(lazy(() => import('app/views/sessions/ResetPassword')));
const CloseTicket = Loadable(lazy(()=>('app/CloseTicket/CloseTicket')));

const AppEchart = Loadable(lazy(() => import('app/views/charts/echarts/AppEchart')));

const InspectionList = Loadable(lazy(() => import('app/Incident/IncidentList')));
const UserList = Loadable(lazy(() => import('app/users/UserList')));
const AnalyticsPage = Loadable(lazy(() => import('app/Analytics/Analytics')))
const Shed = Loadable(lazy(() => import('app/Shed/ShedFormList')));
const Division = Loadable(lazy(() => import('app/Division/DivisionList')));
const StationList = Loadable(lazy(() => import('app/Station/StationList')));
const RoleList = Loadable(lazy(() => import('app/Role/RoleList')));
const CategoryList = Loadable(lazy(() => import('app/Category/CategoryList')));
const FirmList = Loadable(lazy(() => import('app/Firm/FirmList')));
// const RootCauseList = Loadable(lazy(() => import('app/RootCause/RootCauseList')));
const FailureCategoryList = Loadable(lazy(() => import('app/FailureCategory/FailureCategoryList')));
const LocoTypeList = Loadable(lazy(() => import('app/Locotypelist/LocoTypeList')));
const SubCategoryList = Loadable(lazy(() => import('app/SubCategory/SubCategoryList')));
const FailureSubCategoryList = Loadable(lazy(() => import('app/FailureSubCategory/FailureSubCategoryList')));
const DesignationList = Loadable(lazy(() => import('app/Designation/DesignationList')));
const LocoList = Loadable(lazy(() => import('app/Loco/LocoList')));
const GISMapping = Loadable(lazy(() => import('app/GISMapping/GISMapping')));
const KavachDashboard = Loadable(lazy(() => import('app/KavachDashboard/KavachDashboard')));
const IncidentDashboard = Loadable(lazy(() => import('app/IncidentDashboard/IncidentDashboard')));
const OEMIncidentDashboard = Loadable(lazy(() => import('app/OEMIncidentDashboard/OEMIncidentDashboard')));
const CMSDashboard = Loadable(lazy(() => import('app/CMSIncident/CMSDashboard')));
const ReportOym = Loadable(lazy(() => import('app/oemreports/OEMReportDashboard')));
const AssetList = Loadable(lazy(() => import('app/AssetManagement/AssetList')));
const STCASList = Loadable(lazy(() => import('app/STASMaintenance/STCASList')));
const TagList = Loadable(lazy(() => import('app/Tag/TagList')));


const LocoMaintenanceTrip = Loadable(lazy(() => import('app/LocoMaintenanceTrip/LocoMaintenanceTripList')));
const LocoMaintenanceIA = Loadable(lazy(() => import('app/LocoMaintenanceIA/LocoMaintenanceIAList')));
const LocoMaintenanceIB = Loadable(lazy(() => import('app/LocoMaintenanceIB/LocoMaintenanceIBList')));
const LocoMaintenanceIOH = Loadable(lazy(() => import('app/LocoMaintenanceIOH/LocoMaintenanceIOHList')));
const LocoMaintenanceMOH = Loadable(lazy(() => import('app/LocoMaintenanceMOH/LocoMaintenanceMOHList')));

const StationMaintenance = Loadable(lazy(() => import('app/StationMaintenance/StationMaintenanceList')));

const LocoMovement = Loadable(lazy(() => import('app/NMS/LocoMovement')));
const LocoMovementReport = Loadable(lazy(() => import('app/NMS/LocoMovementReport')));

const CMSABN = Loadable(lazy(() => import('app/CMSABN/CMSABNList')));

const FaultPacket = Loadable(lazy(() => import('app/NMS/FaultPacket')));


const NMMSIncident = Loadable(lazy(()=>import('app/NMMSIncident/NMMSIncidentTable')));
const FaultPacketReport = Loadable(lazy(() => import('app/NMS/FaultPacketReport')));

const FailureDetails = Loadable(lazy(()=>import('app/AssetFailureDetail/FailureDetailList')));

// Profile component page
const UserProfile = Loadable(lazy(() => import('app/profile/UserProfile')));

// Configuration component page
const Configuration = Loadable(lazy(() => import('app/configuration/Configuration')));


const MonthlyPerformanceReport = Loadable(lazy(()=>import('app/PerformanceReport/OverallMonthlyPerformanceReport')));

//Reports
const IncidentClosureReport = Loadable(lazy(() => import('app/Reports/IncidentClosureReport')));
const LocoRepeatedIncidents = Loadable(lazy(() => import('app/Reports/LocoRepeatedIncidents')));
const OEMRepeatedIncidents = Loadable(lazy(() => import('app/Reports/OEMRepeatedIncidents')));
const StationIncidentReport = Loadable(lazy(() => import('app/Reports/StationIncidentReport')));
const OpenIncidentTicketsReport = Loadable(lazy(() => import('app/Reports/OpenIncidentTicketsReport')));
const AnalysisReport = Loadable(lazy(() => import('app/Reports/AnalysisReport')));

const routes = [
  {
    element: (
      <AuthGuard>
        <MatxLayout />
      </AuthGuard>
    ),
    children: [
      ...materialRoutes,
      // ...ConfigurationRoutes,
      // dashboard route
      {
        path: '/IncidentDashboard',
        element: <IncidentDashboard />
      },
      {
        path: '/OEMIncidentDashboard',
        element: <OEMIncidentDashboard />
      },
      {
        path: '/failureDetails',
        element: <FailureDetails />
      },
      {
        path: '/failuresubcategory',
        element: <FailureSubCategoryList />
      },
      {
        path: '/CMSIncident',
        element: <CMSDashboard />
      },
      {
        path: '/KavachDashboard',
        element: <KavachDashboard />
      },
      {
        path: '/oemreports',
        element: <ReportOym />
      },
      {
        path: '/analysisreport',
        element: <AnalysisReport />
      },
      {
        path: '/closeticket',
        element: <CloseTicket />
      },

      {
        path: '/incident',
        element: <InspectionList />
      },
      {
        path: '/monthlyreport',
        element: <MonthlyPerformanceReport/>
      },
      {
        path: '/analytics',
        element: <AnalyticsPage />
      },

      {
        path: '/shedlist',
        element: <Shed />
      },
      {
        path: '/locolist',
        element: <LocoList />
      },
      {
        path: '/designationlist',
        element: <DesignationList />
      },
      {
        path: '/divisionlist',
        element: <Division />
      },
      {
        path: '/stationlist',
        element: <StationList />
      },
      {
        path: '/rolelist',
        element: <RoleList />
      },
      {
        path: '/firmlist',
        element: <FirmList />
      },
      {
        path: '/failurecategory',
        element: <FailureCategoryList />
      },
      {
        path: '/rootcausesubcategory',
        element: <RootCauseSubCategoryList />
      },
      {
        path: '/locotypelist',
        element: <LocoTypeList />
      },
      {
        path: '/subcategory',
        element: <SubCategoryList />
      },
      {
        path: '/tripdetail',
        element: <TripDetail/>
      },

      {
        path: '/categorylist',
        element: <CategoryList />
      },
      {
        path: '/taglist',
        element: <TagList />
      },

      // User component route
      {
        path: '/users',
        element: <UserList />
      },

      // User Profile route
      {
        path: '/UserProfile',
        element: <UserProfile />
      },

      {
        path: '/nmmsincident',
        element: <NMMSIncident />
      },

      // Notification Configuration
      {
        path: '/Configuration',
        element: <Configuration />
      },

      // Asset GISMapping
      {
        path: '/gisMapping',
        element: <GISMapping />
      },
      // Tag GISMapping
      {
        path: '/tagMapping',
        element: <TagMapping />
      },

      // Asset Management
      {
        path: '/AssetList',
        element: <AssetList />
      },
      {
        path: '/StcasList',
        element: <STCASList />
      },

      // Loco Maintenance Trip
      {
        path: '/LocoMaintenanceTrip',
        element: <LocoMaintenanceTrip />
      },

      // Loco Maintenance IA
      {
        path: '/LocoMaintenanceIA',
        element: <LocoMaintenanceIA />
      },

      // Loco Maintenance IB
      {
        path: '/LocoMaintenanceIB',
        element: <LocoMaintenanceIB />
      },

      // Loco Maintenance IOH
      {
        path: '/LocoMaintenanceIOH',
        element: <LocoMaintenanceIOH />
      },

      // Loco Maintenance MOH
      {
        path: '/LocoMaintenanceMOH',
        element: <LocoMaintenanceMOH />
      },

      // Station Maintenance
      {
        path: '/StationMaintenance',
        element: <StationMaintenance />
      },

      // NMS Loco Movement
      {
        path: '/LocoMovement',
        element: <LocoMovement />
      },

      // NMS Loco Movement
      {
        path: '/LocoMovementReport',
        element: <LocoMovementReport />
      },

      // CMSABN
      {
        path: '/CMSABN',
        element: <CMSABN />
      },

      // NMS Fault-Packet
      {
        path: '/FaultPacket',
        element: <FaultPacket />
      },

      // NMS Fault-Packet Report
      {
        path: '/FaultPacketReport',
        element: <FaultPacketReport />
      },

      // NMS Stationary-Packet Report
      {
        path: '/StationaryPacketReport',
        element: <StationaryPacketReport />
      },
      // Station NMS Status
      {
        path: '/StationStatus',
        element: <StationStatus />
      },
      {
        path: '/LocoStatus',
        element: <LocoStatus />
      },
      {
        path: '/NMSDashboard',
        element: <NMSDashboard />
      },

      // Incident Ticket Report
      {
        path: '/incidentTicketReport',
        element: <IncidentTicketList />
      },

      // Repeated Incidents Report
      {
        path: '/repeatedIncidentsReport',
        element: <RepeatedIncidentsReport />
      },

      {
        path: '/IncidentClosureReport',
        element: <IncidentClosureReport />
      },
      {
        path: '/LocoRepeatedIncidents',
        element: <LocoRepeatedIncidents />
      },
      {
        path: '/OEMRepeatedIncidents',
        element: <OEMRepeatedIncidents />
      },
      {
        path: '/StationIncidentReport',
        element: <StationIncidentReport />
      },
      {
        path: '/OpenIncidentTicketsReport',
        element: <OpenIncidentTicketsReport />
      }

    ]
  },

  // session pages route
  { path: '/session/404', element: <NotFound /> },
  { path: '/session/signin', element: <JwtLogin /> },
  { path: '/session/signup', element: <JwtRegister /> },
  // { path: '/UserProfile', element: <UserProfile /> },

  { path: '/', element: <Navigate to="session/signin" /> },
  { path: '*', element: <NotFound /> }
];

export default routes;
