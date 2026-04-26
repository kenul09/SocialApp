import { memo } from "react";
import { Box, Typography, Stack } from "@mui/material";
import {
  Home,
  People,
  Group,
  Article,
  Settings,
  AccountBox,
} from "@mui/icons-material";

const sections = [
  {
    title: "Əsas",
    items: [
      { icon: <Home />, text: "Ana səhifə", active: true },
      { icon: <People />, text: "Dostlar" },
      { icon: <Group />, text: "Qruplar" },
      { icon: <Article />, text: "Səhifələr" },
    ],
  },
  {
    title: "Hesab",
    items: [
      { icon: <AccountBox />, text: "Profil" },
      { icon: <Settings />, text: "Parametrlər" },
    ],
  },
];

const Leftbar = memo(() => {
  return (
    <Box
      flex={1}
      sx={{
        display: { xs: "none", sm: "flex" },
        flexDirection: "column",
        position: "sticky",
        top: 80,
        height: "calc(100vh - 96px)",
        minWidth: 210,
        maxWidth: 230,
        p: "16px 12px",
        ml: 2,
        my: 1.5,
        bgcolor: "var(--card-bg)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: "22px",
        border: "1px solid var(--card-border)",
        boxShadow: "var(--shadow-md)",
        overflowY: "auto",
        scrollbarWidth: "none",
        "&::-webkit-scrollbar": { display: "none" },
        transition: "background 0.3s ease, border-color 0.3s ease",
      }}
    >
      {sections.map((section) => (
        <Box key={section.title} mb={3}>
          <Typography
            sx={{
              fontSize: "10px",
              fontWeight: 800,
              letterSpacing: "1.5px",
              color: "var(--text-disabled)",
              textTransform: "uppercase",
              px: "10px",
              mb: 1.5,
            }}
          >
            {section.title}
          </Typography>

          <Stack spacing={0.6}>
            {section.items.map((item) => (
              <Box
                key={item.text}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  px: "14px",
                  py: "10px",
                  borderRadius: "14px",
                  cursor: "pointer",
                  fontWeight: item.active ? 700 : 500,
                  fontSize: 14,
                  color: item.active
                    ? "var(--accent)"
                    : "var(--text-secondary)",
                  bgcolor: item.active
                    ? "rgba(93, 202, 165, 0.12)"
                    : "transparent",
                  border: item.active
                    ? "1px solid rgba(93, 202, 165, 0.22)"
                    : "1px solid transparent",
                  transition: "all 0.25s ease",
                  "& svg": {
                    fontSize: 20,
                    opacity: item.active ? 1 : 0.65,
                  },
                  "&:hover": {
                    bgcolor: item.active
                      ? "rgba(93, 202, 165, 0.16)"
                      : "rgba(0,0,0,0.04)",
                    color: item.active
                      ? "var(--accent)"
                      : "var(--text-primary)",
                    transform: "translateX(5px)",
                    "& svg": { opacity: 1 },
                  },
                  "&:active": { transform: "scale(0.97)" },
                }}
              >
                {item.icon}
                <Typography
                  component="span"
                  fontSize="inherit"
                  fontWeight="inherit"
                  color="inherit"
                >
                  {item.text}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      ))}
    </Box>
  );
});

export default Leftbar;