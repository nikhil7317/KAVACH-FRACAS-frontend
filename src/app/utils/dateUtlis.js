export const formatEpochDateTime = (epoch) => {
  if (!epoch) {
    return "";
  }

  const date = new Date(epoch);
  const ISTDate = new Date(date.getTime());

  const day = String(ISTDate.getDate()).padStart(2, '0');
  const month = String(ISTDate.getMonth() + 1).padStart(2, '0');
  const year = ISTDate.getFullYear();

  const hours = String(ISTDate.getHours()).padStart(2, '0');
  const minutes = String(ISTDate.getMinutes()).padStart(2, '0');
  const seconds = String(ISTDate.getSeconds()).padStart(2, '0');

  return `${day}-${month}-${year} ${hours}:${minutes}:${seconds}`;
};

export const formatEpochDate = (epoch) => {

  if (!epoch) {
    return "";
  }

  const date = new Date(epoch);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;

};

export const formatEpochTime = (epoch) => {
  if (!epoch) {
    return "";
  }

  const date = new Date(epoch);
  const ISTDate = new Date(date.getTime());

  const day = String(ISTDate.getDate()).padStart(2, '0');
  const month = String(ISTDate.getMonth() + 1).padStart(2, '0');
  const year = ISTDate.getFullYear();

  const hours = String(ISTDate.getHours()).padStart(2, '0');
  const minutes = String(ISTDate.getMinutes()).padStart(2, '0');
  const seconds = String(ISTDate.getSeconds()).padStart(2, '0');

  return `${hours}:${minutes}:${seconds}`;
};

export const formatYYMMDDDateTime = (dateTimeString) => {
    // Check if the dateTimeString is valid and in the expected format
    if (!dateTimeString || typeof dateTimeString !== 'string') {
        return '';
    }

    // Split the date and time parts
    const [datePart, timePart] = dateTimeString.split(' ');

    if (!datePart || !timePart) {
        return '';
    }

    const dateParts = datePart.split('-');
    if (dateParts.length !== 3) {
        return '';
    }

    const [year, month, day] = dateParts;

    // Validate that year, month, and day are numbers and within valid ranges
    if (
        isNaN(year) || isNaN(month) || isNaN(day) ||
        year.length !== 4 || month.length !== 2 || day.length !== 2 ||
        parseInt(month, 10) < 1 || parseInt(month, 10) > 12 ||
        parseInt(day, 10) < 1 || parseInt(day, 10) > 31
    ) {
        return '';
    }

    // Return the formatted date and time
    return `${day}-${month}-${year} ${timePart}`;
};