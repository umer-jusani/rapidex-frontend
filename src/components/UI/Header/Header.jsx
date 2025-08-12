'use client'

import { MenuIcon, NotificationsIcon } from '@/assests'
import { toggleSidebarMenu } from '@/store/slices/slice'
import { Badge, Button, IconButton, Stack, Typography, Box, Menu, MenuItem } from '@mui/material'
import { useRouter } from 'next/navigation'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import "./Header.css"
import Profile from '@/shared/common-layouts/profile/Profile'
import { AppBarStyled, ToolbarStyled } from './ui'

const Header = ({ title }) => {
  const dispatch = useDispatch()
  const openMenu = useSelector((state) => state.general.sidebarOpenMenu)
  const router = useRouter()
  const [locationAnchorEl, setLocationAnchorEl] = useState(null)

  const today = new Date()
  const options = { weekday: "long", year: "numeric", month: "long", day: "numeric" }
  const formattedDate = today.toLocaleDateString("en-US", options)

  const handleMenuToggle = () => {
    dispatch(toggleSidebarMenu())
  }

  const handleLocationClick = (event) => {
    setLocationAnchorEl(event.currentTarget)
  }

  const handleLocationClose = () => {
    setLocationAnchorEl(null)
  }

  return (
    <>
      <AppBarStyled
        position="sticky"
        sx={{ backgroundColor: 'background.default', py: 1 }}
        elevation={1}
      >
        <ToolbarStyled>
          {/* Left Section */}
          <Stack maxWidth={440} spacing={2} direction="row" alignItems="center">
            <MenuIcon
              color="primary"
              sx={{
                fontSize: '30px',
                display: { xs: 'block', md: 'block' },
                fontWeight: 'bolder',
                cursor: 'pointer',
              }}
              onClick={handleMenuToggle}
            />
            
            <Stack spacing={1} direction="column" alignItems="flex-start">
              <Typography variant="h5" component="h1" className="header-heading" sx={{ mb: 0.5 }}>
                {title}ss
              </Typography>
              <Typography variant="caption" color="text.secondary" className="header-sub-heading">
                {formattedDate}
              </Typography>
            </Stack>
          </Stack>

          {/* Right Section */}
          <Stack direction="row" alignItems="center" spacing={2}>
            {/* Search Box */}
            <Box className="heading-search-bar">
              <i className="bi bi-search"></i>
              <input type="text" placeholder="Search" />
            </Box>

            {/* Notification Icon */}
            <IconButton
              className="heading-notification"
              sx={{
                backgroundColor: 'grey.100',
                '&:hover': {
                  backgroundColor: 'grey.200',
                }
              }}
            >
              <Badge badgeContent={0} color="error">
                <i className="bi bi-bell"></i>
              </Badge>
            </IconButton>

            {/* Location Dropdown */}
            <Button
              variant="outlined"
              startIcon={<i className="bi bi-geo-alt"></i>}
              onClick={handleLocationClick}
              sx={{
                textTransform: 'none',
                borderColor: 'grey.300',
                color: 'text.primary'
              }}
            >
              <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
                Pakistan
              </Typography>
            </Button>
            
            <Menu
              anchorEl={locationAnchorEl}
              open={Boolean(locationAnchorEl)}
              onClose={handleLocationClose}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
            >
              <MenuItem onClick={handleLocationClose}>Pakistan</MenuItem>
              <MenuItem onClick={handleLocationClose}>USA</MenuItem>
              <MenuItem onClick={handleLocationClose}>UK</MenuItem>
            </Menu>

            {/* Profile Section - Using Profile Component */}
            <Profile dropdown={true} />
          </Stack>
        </ToolbarStyled>
      </AppBarStyled>
    </>
  )
}

export default Header
