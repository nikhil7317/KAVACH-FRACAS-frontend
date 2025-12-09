import axiosInstance from "../../axios";

/* ---------- existing chart data ---------- */
export const fetchRRD = async (fileName, startDate = null, endDate = null) => {
  try {
    let url = `/traffic/${fileName}`;
    if (startDate && endDate) url += `?startDate=${startDate}&endDate=${endDate}`;
    const { data } = await axiosInstance.get(url);
    return data;                      
  } catch (e) {
    console.error("RRD Fetch Error:", e);
    throw e;
  }
};

/* ---------- NEW: report + device info ---------- */
export const fetchReport = async (fileName, hostId, startDate = null, endDate = null) => {
  try {
    let url = `/traffic/report/${fileName}/${hostId}`;
    const params = new URLSearchParams();
    if (startDate) params.append("startDate", startDate);
    if (endDate)   params.append("endDate", endDate);
    if (params.toString()) url += `?${params}`;

    const { data } = await axiosInstance.get(url);
    return data;                      
  } catch (e) {
    console.error("Report Fetch Error:", e);
    throw e;
  }
};