"use client";

import { ProfileMenus } from "@/shared/constant/constant";
import { useState } from "react";
import { useSelector } from "react-redux";
import { Avatar, Box, Chip, IconButton, Stack, Typography, Menu, MenuItem } from "@mui/material";

const Profile = ({ dropdown }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const { user } = useSelector((state) => state.general);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuClick = (action) => {
    console.log("Menu clicked:", action);
    handleClose();
    // Add your action handling logic here
  };

  return (
    <Box sx={{ backgroundColor: "background.body" }}>
      <IconButton
        size="large"
        aria-label="show notifications"
        color="inherit"
        aria-controls="profile-menu"
        aria-haspopup="true"
        onClick={handleClick}
        sx={{
          "&:hover": {
            backgroundColor: "transparent",
          },
        }}
      >
        <Avatar
          alt={user?.name || "User"}
          src={user?.profile_image?.url || "/avatar/avatar.jpeg"}
          sx={{
            width: 35,
            height: 35,
          }}
        />
        <Stack marginLeft={1} textAlign={"left"}>
          <Stack direction={"row"} alignItems={"center"} gap={1}>
            <Typography
              variant="body2"
              color="text.primary"
              fontWeight={"bold"}
            >
              {user?.first_name} {user?.last_name}
            </Typography>
            <Chip
              label={user?.name || "User"}
              variant="outlined"
              size="small"
              color="primary"
              sx={{ fontSize: 11, padding: 0 }}
            />
          </Stack>
          <Typography variant="caption" color="text.disabled">
            {user?.email || "user@example.com"}
          </Typography>
        </Stack>
      </IconButton>
      
      {dropdown && (
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleClose}
          anchorOrigin={{
            vertical: 'bottom',
            horizontal: 'left',
          }}
          transformOrigin={{
            vertical: 'top',
            horizontal: 'left',
          }}
          sx={{
            '& .MuiPaper-root': {
              minWidth: '180px',
              mt: 1,
            }
          }}
        >
          {ProfileMenus.map((item) => (
            <MenuItem key={item.id} onClick={() => handleMenuClick(item.action)}>
              <i className={item.icon} style={{ marginRight: '8px' }}></i>
              {item.name}
            </MenuItem>
          ))}
        </Menu>
      )}
    </Box>
  );
};

export default Profile;
