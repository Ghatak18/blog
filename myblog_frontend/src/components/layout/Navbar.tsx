import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store";
import { logout } from "../../store/authSlice";

const Navbar = () => {
  const user = useAppSelector((state) => state.auth.user);
  //const user = useAppSelector((state): User | null => state.auth.user);

  const dispatch = useAppDispatch();

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{ borderBottom: 1, borderColor: "divider" }}
    >
      <Toolbar sx={{ justifyContent: "space-between" }}>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{
            textDecoration: "none",
            color: "primary.main",
            fontWeight: 800,
          }}
        >
          MyBlog
        </Typography>
        <Box>
          {user && (
            <Button
              component={RouterLink}
              to="/create-post"
              color="primary"
              variant="contained"
              size="small"
            >
              Write
            </Button>
          )}
          {user ? (
            <Button onClick={() => dispatch(logout())} color="inherit">
              Logout
            </Button>
          ) : (
            <Button
              component={RouterLink}
              to="/login"
              color="primary"
              variant="outlined"
            >
              Login
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
