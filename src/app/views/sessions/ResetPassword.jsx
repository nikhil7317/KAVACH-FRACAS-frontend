import { Box, Button, Card, Grid, Stack, styled, TextField, Typography } from '@mui/material';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const FlexBox = styled(Box)(() => ({
    display: 'flex',
    alignItems: 'center',
}));

const JustifyBox = styled(FlexBox)(() => ({
    justifyContent: 'center',
}));

const ContentBox = styled(Box)(({ theme }) => ({
    padding: 32,
    background: theme.palette.background.default,
    marginTop: -16,
}));

const ForgotPasswordRoot = styled(JustifyBox)(() => ({
    background: '#1A2038',
    minHeight: '100vh !important',
    '& .card': {
        maxWidth: 500,
        margin: '1rem',
        borderRadius: 12,
    },
}));

const ResetPassword = () => {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [newpassword, setNewPassword] = useState('');
    const handleFormSubmit = () => {
        // console.log(email);
    };

    return (
        <ForgotPasswordRoot>
            <Card className="card">
                <Grid container>
                    <Grid item xs={12}>
                        <JustifyBox p={4}>
                            <Stack direction="column" spacing={2} alignItems="center">
                                <img width="50" src="/assets/images/padlock.png" alt="" />
                                <Typography variant="h5">
                                    Reset Password
                                </Typography>
                            </Stack>
                        </JustifyBox>

                        <ContentBox>
                            <form onSubmit={handleFormSubmit}>
                                <TextField
                                    type="password"
                                    name="password"
                                    size="small"
                                    label="Old Password"
                                    value={password}
                                    variant="outlined"
                                    onChange={(e) => setPassword(e.target.value)}
                                    sx={{ mb: 3, width: '100%' }}
                                />
                                <TextField
                                    type="password"
                                    name="newpassword"
                                    size="small"
                                    label="New Password"
                                    value={newpassword}
                                    variant="outlined"
                                    onChange={(e) => setNewPassword(e.target.value)}
                                    sx={{ mb: 3, width: '100%' }}
                                />

                                <Button fullWidth variant="contained" color="success" type="submit">
                                    Update Password
                                </Button>
                                {/* <Button
                  fullWidth
                  color="primary"
                  variant="outlined"
                  onClick={() => navigate(-1)}
                  sx={{ mt: 2 }}
                >
                  Go Back
                </Button> */}
                            </form>
                        </ContentBox>
                    </Grid>
                </Grid>
            </Card>
        </ForgotPasswordRoot>
    );
};

export default ResetPassword;
