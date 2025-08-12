"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import PropTypes from 'prop-types';
import avatar from "../../../public/avatar/avatar.jpeg";
import logo from "../../../public/sidebar-log.png";
import "./sidebar.css";
import { useDispatch, useSelector } from 'react-redux';
import { setOpenMenu } from '@/store/slices/slice';
import { menuItems } from "../../../routes";

// Material-UI imports
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  useMediaQuery,
  Drawer,
  Toolbar,
  Collapse,
} from '@mui/material';
import { ExpandLess, ExpandMore } from '@mui/icons-material';

const DrawerStyles = {
  '&.Mui-selected, &:hover': {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    '& *': {
      color: '#FF5733',
      transition: '0.2s all ease-in-out',
    },
    '&::before': {
      height: '100%',
      backgroundColor: '#FF5733',
    },
  },
  '&::before': {
    content: `''`,
    position: 'absolute',
    top: '50%',
    right: '0',
    transform: 'translateY(-50%)',
    height: '0',
    width: '4px',
    backgroundColor: '#FF5733',
    transition: '0.2s all ease-in-out',
  },
  gap: 1.5,
};

const nestedDrawerStyle = {
  '&.Mui-selected, &:hover': {
    '& *': {
      color: '#FF5733',
      transition: '0.2s all ease-in-out',
    },
  },
  gap: 1.5,
  pl: 4,
};

const Sidebar = ({ user, userPermissions, window }) => {
  const pathname = usePathname();
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const matches = useMediaQuery('(min-width:900px)');
  const dispatch = useDispatch();
  const openMenu = useSelector((state) => state.general.sidebarOpenMenu);

  useEffect(() => {
    setIsClient(true);
  }, []);

  console.log(userPermissions, "userPermissions");

  const hasPermission = (itemPermissions) => {
    if (!itemPermissions || itemPermissions.length === 0) return true;
    return itemPermissions.some((perm) => userPermissions?.includes(perm));
  };

  const handleLogout = () => {
    localStorage.removeItem("authToken");
    sessionStorage.removeItem("authToken");
    router.push("/login");
  };

  const isSelected = (link) => {
    return pathname === link;
  };

  const drawer = (
    <Box
      sx={{
        overflowY: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': {
          display: 'none',
        },
      }}
      display="flex"
      flexDirection="column"
      height="100vh"
    >
      <Box flex={1}>
        <Toolbar
          sx={{ gap: 1.5, overflow: 'hidden', px: '16px' }}
          disableGutters
        >
          <Box style={{ marginInline: 'auto', paddingBlock: '10px' }}>
            <Image
              src={logo}
              className="main-logo"
              alt="Sidebar Logo"
              style={{
                width: '100%',
                height: '4.8rem',
                objectFit: 'contain',
              }}
            />
          </Box>
        </Toolbar>
        <Divider sx={{ mb: 3 }} />

        {/* User Profile Section */}
        <Box
          sx={{
            backgroundColor: "#FF5733",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            margin: "0 16px 24px 16px",
            padding: "12px",
          }}
        >
          <Box
            sx={{
              width: "40px",
              height: "40px",
              overflow: "hidden",
              borderRadius: "50%",
              backgroundColor: "#fff",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              marginRight: "12px",
            }}
          >
            <Image src={avatar} alt="User Profile Image" width={40} height={40} />
          </Box>
          <Typography variant="h6" sx={{ color: "text.primary", fontWeight: "500" }}>
            {user?.name}
          </Typography>
        </Box>

        {/* Menu Items */}
        <List sx={{ alignSelf: 'flex-end' }}>
          {menuItems.map((item, index) =>
            hasPermission(item.permissions) && (
              <NavItem
                key={index}
                item={item}
                isSelected={isSelected}
                openMenu={openMenu}
                setOpenMenu={(value) => dispatch(setOpenMenu(value))}
                handleLogout={handleLogout}
                matches={matches}
              />
            )
          )}
        </List>
      </Box>
    </Box>
  );

  const container = window !== undefined ? () => window().document.body : undefined;

  // Prevent hydration mismatch
  if (!isClient) {
    return null;
  }

  return (
    <Drawer
      container={container}
      variant={matches ? 'temporary' : 'temporary'}
      open={openMenu}
      onClose={() => dispatch(setOpenMenu(!openMenu))}
      ModalProps={{
        keepMounted: true,
      }}
      sx={{
        '& .MuiDrawer-paper': {
          boxSizing: 'border-box',
          width: 250,
          backgroundColor: 'primary.secondary',
          color: 'white',
        },
      }}
    >
      {drawer}
    </Drawer>
  );
};

const NavItem = ({ item, isSelected, openMenu, setOpenMenu, handleLogout, matches }) => {
  if (item.name === "Log Out") {
    return (
      <ListItem disablePadding>
        <ListItemButton
          onClick={handleLogout}
          sx={{
            ...DrawerStyles,
            '&:hover': {
              backgroundColor: '#FF8A8A',
              '& *': {
                color: 'white',
              },
            },
          }}
        >
          <ListItemIcon sx={{ minWidth: 'min-content', color: 'white' }}>
            <i className={`bi ${item.icon}`}></i>
          </ListItemIcon>
          <ListItemText>
            <Typography fontWeight="medium" color="white">
              {item.name}
            </Typography>
          </ListItemText>
        </ListItemButton>
      </ListItem>
    );
  }

  return (
    <ListItem disablePadding>
      <ListItemButton 
        onClick={() => {
          router.push(item.link);
          if (!matches) {
            setOpenMenu(!openMenu);
          }
        }}
        sx={DrawerStyles} 
        selected={isSelected(item.link)}
      >
        <ListItemIcon sx={{ minWidth: 'min-content', color: 'white' }}>
          <i className={`bi ${item.icon}`}></i>
        </ListItemIcon>
        <ListItemText>
          <Typography fontWeight="medium" color="white">
            {item.name}
          </Typography>
        </ListItemText>
      </ListItemButton>
    </ListItem>
  );
};

Sidebar.propTypes = {
  user: PropTypes.object,
  userPermissions: PropTypes.array,
  window: PropTypes.func,
};

export default Sidebar;
