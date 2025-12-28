import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Collapse,
} from "@mui/material";
import { Link } from "react-router-dom";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

function MobileMenuItem({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <ListItemButton
        component={item.path ? Link : "div"}
        to={item.path}
        onClick={() => setOpen(!open)}
      >
        <ListItemText primary={item.label} />
        {item.children && <ExpandMoreIcon />}
      </ListItemButton>

      {item.children && (
        <Collapse in={open}>
          <List component="div" disablePadding sx={{ pl: 2 }}>
            {item.children.map((child) =>
              child.children ? (
                <MobileMenuItem key={child.label} item={child} />
              ) : (
                <ListItemButton
                  key={child.label}
                  component={Link}
                  to={child.path}
                >
                  <ListItemText primary={child.label} />
                </ListItemButton>
              )
            )}
          </List>
        </Collapse>
      )}
    </>
  );
}

export default function MobileMenu({ open, onClose, menus }) {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <List sx={{ width: 280 }}>
        {menus.map((menu) => (
          <MobileMenuItem key={menu.label} item={menu} />
        ))}
      </List>
    </Drawer>
  );
}
