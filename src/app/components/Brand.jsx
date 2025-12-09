import { Box, styled } from '@mui/material';
import { FracasWordart } from 'app/components';
import { FracasLogo } from 'app/components';
import useSettings from 'app/hooks/useSettings';
import { Span } from './Typography'; 

const BrandRoot = styled(Box)(() => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  // padding: '20px 5px 0px 25px',
  background: 'linear-gradient(to right, #f9610f, #f2a200)', // Gradient from orange to a lighter shade
  fontWeight:"600",
  // fontSize:"50px",
  letterSpacing:"10"
}));

const StyledSpan = styled(Span)(({ mode }) => ({
  fontSize: '15px', // Larger text size
  display: mode === 'compact' ? 'none' : 'block',
  background: 'transparent', // Ensures no background color if needed
  borderRadius: '8px', // Optional: adds rounded corners for the padding area
  color: 'white', // Optional: change text color if necessary
  lineHeight: 1.0,
}));

const Brand = ({ children }) => {
  const { settings } = useSettings();
  const leftSidebar = settings.layout1Settings.leftSidebar;
  const { mode } = leftSidebar;

  return (
    <BrandRoot>
      <Box display="flex" justifyContent="space-between" alignItems="end">
        {/* <FracasLogo /> */}
        <FracasWordart />
        <StyledSpan mode={mode} className="" >
          for <br />Kavach 3.2
        </StyledSpan>
      </Box>

      {/* <Box className="sidenavHoverShow" sx={{ display: mode === 'compact' ? 'none' : 'block' }}>
        {children || null}
      </Box> */}
    </BrandRoot>
  );
};

export default Brand;
