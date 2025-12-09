import { AppBar, Button, ThemeProvider, Toolbar, styled, useTheme } from '@mui/material';
import useSettings from 'app/hooks/useSettings';
import { topBarHeight } from 'app/utils/constant';
import { Paragraph, Span } from './Typography';

const AppFooter = styled(Toolbar)(() => ({
  display: 'flex',
  alignItems: 'center',
  minHeight: topBarHeight,
  '@media (max-width: 499px)': {
    display: 'table',
    width: '100%',
    minHeight: 'auto',
    padding: '1rem 0',
    '& .container': {
      flexDirection: 'column !important',
      '& a': { margin: '0 0 16px !important' }
    }
  }
}));

const FooterContent = styled('div')(() => ({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  padding: '0px 1rem',
  maxWidth: '1170px',
  // margin: '0 auto'
  justifyContent: 'center'
}));

const Footer = () => {
  const theme = useTheme();
  const { settings } = useSettings();

  const footerTheme = settings.themes[settings.footer.theme] || theme;

  return (
    <ThemeProvider theme={footerTheme}>
      <AppBar color="primary" position="static" sx={{ zIndex: 96 }}>
        <AppFooter>
          <FooterContent>

            <img src="/assets/images/fracas_logo.png" width="4%" alt='' />
            <Paragraph>
              &nbsp;FRACAS for Kavach 3.2 
            </Paragraph>
            &nbsp;|&nbsp; 
            <Paragraph>
              Developed by&nbsp; 
            </Paragraph>
            <img src="/assets/images/sms-images/rb_logo.png" width="8%" alt='' />
            &nbsp; 
            <Paragraph>
              <a href="https://railbit.in/" target='_blank' sx={{ fontWeight: 'bold' }}>Railbit Engineers Pvt. Ltd. </a>
            </Paragraph>
            
          </FooterContent>
        </AppFooter>
      </AppBar>
    </ThemeProvider>
  );
};

export default Footer;
