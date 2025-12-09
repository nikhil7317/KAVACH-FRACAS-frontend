import { AppBar, styled } from '@mui/material';

const FooterContent = styled('div')(() => ({
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  padding: '0px 1rem',
  // maxWidth: '1170px',
  // margin: '0 auto'
  justifyContent: 'center'
}));

const Footer = () => {

  return (

    <AppBar position="static" sx={{ color: 'black', background: 'none' }}>

      <FooterContent>
        &copy; {new Date().getFullYear()} - Developed by &nbsp;
        <img src="/assets/images/sms-images/rb_logo.png" width="5%" alt='' />
        &nbsp;
        <a href="https://railbit.in/" target='_blank' sx={{ fontWeight: 'bold' }}>Railbit Engineers Pvt. Ltd. </a>
      </FooterContent>

    </AppBar>

  );
};

export default Footer;
