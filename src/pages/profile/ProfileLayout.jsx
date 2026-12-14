import { Box, List, ListItemButton, ListItemText, Paper } from '@mui/material'
import React from 'react'
import { Link, Outlet } from 'react-router-dom'

export default function ProfileLayout() {
  return (
    <Box>
        <Paper>
            <List>
                <ListItemButton component={Link} to="/profile">
                    <ListItemText>MyProfile</ListItemText>
                </ListItemButton>

                <ListItemButton component={Link} to="/profile/orders">
                    <ListItemText>MyOrders</ListItemText>
                </ListItemButton>
            </List>
        </Paper>

        <Paper>
            <Outlet />
        </Paper>
    </Box>
  )
}
