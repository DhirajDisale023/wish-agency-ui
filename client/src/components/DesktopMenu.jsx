import React, { useState } from "react";
import { Button, Menu, MenuItem, Box } from "@mui/material";
import { Link } from "react-router-dom";

/**
 * Recursive nested menu (CLICK based — reliable)
 */
function NestedMenu({ item, closeAll }) {
  const [anchorEl, setAnchorEl] = useState(null);

  return (
    <>
      <MenuItem onClick={(e) => setAnchorEl(e.currentTarget)}>
        {item.label} ▸
      </MenuItem>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "left" }}
      >
        {item.children.map((child) =>
          child.children ? (
            <NestedMenu
              key={child.label}
              item={child}
              closeAll={closeAll}
            />
          ) : (
            <MenuItem
              key={child.label}
              component={Link}
              to={child.path}
              onClick={closeAll}
            >
              {child.label}
            </MenuItem>
          )
        )}
      </Menu>
    </>
  );
}

export default function DesktopMenu({ menus }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);

  const closeAll = () => {
    setAnchorEl(null);
    setActiveMenu(null);
  };

  return (
    <Box sx={{ display: "flex", gap: 3 }}>
      {menus.map((menu) =>
        menu.children ? (
          <div key={menu.label}>
            <Button
              color="inherit"
              onClick={(e) => {
                setAnchorEl(e.currentTarget);
                setActiveMenu(menu);
              }}
            >
              {menu.label}
            </Button>

            <Menu
              anchorEl={anchorEl}
              open={activeMenu === menu}
              onClose={closeAll}
            >
              {menu.children.map((item) =>
                item.children ? (
                  <NestedMenu
                    key={item.label}
                    item={item}
                    closeAll={closeAll}
                  />
                ) : (
                  <MenuItem
                    key={item.label}
                    component={Link}
                    to={item.path}
                    onClick={closeAll}
                  >
                    {item.label}
                  </MenuItem>
                )
              )}
            </Menu>
          </div>
        ) : (
          <Button
            key={menu.label}
            color="inherit"
            component={Link}
            to={menu.path}
          >
            {menu.label}
          </Button>
        )
      )}
    </Box>
  );
}
