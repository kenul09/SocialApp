import { memo } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  InputBase,
  Box,
  Badge,
  Avatar,
  Stack,
  IconButton,
} from "@mui/material";
import { Search, Mail, Notifications } from "@mui/icons-material";

const Navbar = memo(({ darkMode, setDarkMode }) => {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "var(--navbar-bg)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: "1px solid var(--card-border)",
        top: 0,
        zIndex: 1100,
        transition: "background 0.3s ease",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          minHeight: "64px !important",
          px: { xs: 2, sm: 4 },
        }}
      >
        {/* Logo */}
        <Typography
          variant="h6"
          sx={{
            fontWeight: 800,
            fontSize: 22,
            letterSpacing: "-1px",
            color: "var(--text-primary)",
            cursor: "pointer",
            userSelect: "none",
            display: { xs: "none", sm: "block" },
          }}
        >
          social<span style={{ color: "var(--accent)" }}>.</span>
        </Typography>

        {/* Search */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            bgcolor: "var(--bg)",
            borderRadius: "14px",
            px: 2,
            py: 0.8,
            width: { xs: "60%", sm: "320px" },
            border: "1.5px solid transparent",
            transition: "all 0.3s ease",
            "&:focus-within": {
              bgcolor: "var(--card-bg)",
              borderColor: "var(--accent)",
              boxShadow: "0 4px 20px rgba(93,202,165,0.15)",
              width: { xs: "65%", sm: "350px" },
            },
          }}
        >
          <Search sx={{ color: "var(--accent)", fontSize: 20 }} />
          <InputBase
            placeholder="Axtar..."
            sx={{
              color: "var(--text-primary)",
              fontSize: 14,
              fontWeight: 500,
              width: "100%",
              "& input::placeholder": {
                color: "var(--text-disabled)",
                opacity: 1,
              },
            }}
          />
        </Box>

        {/* Actions */}
        <Stack direction="row" alignItems="center" spacing={1.5}>
          {/* Dark Mode Toggle */}
          <Box
            onClick={() => setDarkMode((prev) => !prev)}
            sx={{
              width: 46,
              height: 26,
              borderRadius: "13px",
              position: "relative",
              cursor: "pointer",
              bgcolor: darkMode
                ? "rgba(93,202,165,0.18)"
                : "rgba(0,0,0,0.07)",
              border: `1.5px solid ${
                darkMode ? "var(--accent)" : "transparent"
              }`,
              transition: "all 0.3s ease",
            }}
          >
            <Box
              sx={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                bgcolor: darkMode ? "var(--accent)" : "#fff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                position: "absolute",
                top: 2,
                left: darkMode ? "calc(100% - 21px)" : 3,
                transition:
                  "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            />
          </Box>

          {/* Mail & Notifications */}
          {[
            { icon: <Mail fontSize="small" />, count: 4 },
            { icon: <Notifications fontSize="small" />, count: 7 },
          ].map((item, i) => (
            <Box
              key={i}
              sx={{
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                borderRadius: "12px",
                bgcolor: "var(--bg)",
                color: "var(--text-secondary)",
                cursor: "pointer",
                transition: "all 0.2s ease",
                "&:hover": {
                  bgcolor: "rgba(93,202,165,0.1)",
                  color: "var(--accent)",
                  transform: "translateY(-2px)",
                },
              }}
            >
              <Badge
                badgeContent={item.count}
                sx={{
                  "& .MuiBadge-badge": {
                    bgcolor: "var(--accent)",
                    color: "#fff",
                    fontSize: 10,
                    fontWeight: 700,
                    minWidth: 17,
                    height: 17,
                    border: "2px solid var(--navbar-bg)",
                  },
                }}
              >
                {item.icon}
              </Badge>
            </Box>
          ))}

          {/* Avatar */}
          <Avatar
            sx={{
              width: 40,
              height: 40,
              fontSize: 14,
              fontWeight: 800,
              background: "linear-gradient(135deg, #5DCAA5, #378ADD)",
              border: "2.5px solid var(--card-bg)",
              boxShadow: "0 4px 14px rgba(93,202,165,0.35)",
              cursor: "pointer",
              transition:
                "transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              "&:hover": { transform: "scale(1.12) rotate(5deg)" },
            }}
          >
            SR
          </Avatar>
        </Stack>
      </Toolbar>
    </AppBar>
  );
});

export default Navbar;