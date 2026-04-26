import { memo } from "react";
import { Box, Typography, Avatar, Stack } from "@mui/material";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import BrushIcon from "@mui/icons-material/Brush";

const friends = [
  {
    name: "Tural",
    status: "Aktiv indi",
    bg: "rgba(93, 202, 165, 0.15)",
    color: "#5DCAA5",
    online: true,
  },
  {
    name: "Nigar",
    status: "5 dəq əvvəl",
    bg: "rgba(240, 153, 123, 0.15)",
    color: "#F0997B",
    online: false,
  },
  {
    name: "Rəşad",
    status: "Aktiv indi",
    bg: "rgba(55, 138, 221, 0.15)",
    color: "#378ADD",
    online: true,
  },
];

const trends = [
  {
    icon: <WhatshotIcon sx={{ fontSize: 15, color: "#D85A30" }} />,
    tag: "#ReactJS",
    count: "2.4k",
  },
  {
    icon: <LightbulbIcon sx={{ fontSize: 15, color: "#BA7517" }} />,
    tag: "#MUI",
    count: "1.1k",
  },
  {
    icon: <BrushIcon sx={{ fontSize: 15, color: "#533AB7" }} />,
    tag: "#Design",
    count: "890",
  },
];

const photos = [
  "https://picsum.photos/seed/r1/150/150",
  "https://picsum.photos/seed/r2/150/150",
  "https://picsum.photos/seed/r3/150/150",
  "https://picsum.photos/seed/r4/150/150",
];

const SectionLabel = ({ children }) => (
  <Typography
    sx={{
      fontSize: "10px",
      fontWeight: 800,
      letterSpacing: "1.5px",
      color: "var(--text-disabled)",
      textTransform: "uppercase",
      mb: 1.5,
    }}
  >
    {children}
  </Typography>
);

const Rightbar = memo(() => {
  return (
    <Box
      sx={{
        display: { xs: "none", lg: "flex" },
        flexDirection: "column",
        position: "sticky",
        top: 80,
        height: "calc(100vh - 96px)",
        minWidth: 240,
        maxWidth: 260,
        p: "20px 16px",
        mr: 2,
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
      {/* Online Friends */}
      <SectionLabel>Online Dostlar</SectionLabel>
      <Stack spacing={0.5} mb={3.5}>
        {friends.map((f) => (
          <Box
            key={f.name}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: "8px 10px",
              borderRadius: "14px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              "&:hover": {
                bgcolor: "rgba(0,0,0,0.03)",
                transform: "translateX(-4px)",
              },
            }}
          >
            <Box position="relative" flexShrink={0}>
              <Avatar
                sx={{
                  width: 38,
                  height: 38,
                  bgcolor: f.bg,
                  color: f.color,
                  fontSize: 13,
                  fontWeight: 700,
                  border: `1px solid ${f.color}33`,
                }}
              >
                {f.name[0]}
              </Avatar>
              {f.online && (
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    bgcolor: "#5DCAA5",
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    border: "2px solid var(--card-bg)",
                    boxShadow: "0 0 6px rgba(93,202,165,0.8)",
                  }}
                />
              )}
            </Box>
            <Box overflow="hidden">
              <Typography
                fontSize={13}
                fontWeight={700}
                color="var(--text-primary)"
                noWrap
              >
                {f.name}
              </Typography>
              <Typography
                fontSize={11}
                color="var(--text-disabled)"
                noWrap
              >
                {f.status}
              </Typography>
            </Box>
          </Box>
        ))}
      </Stack>

      {/* Trends */}
      <SectionLabel>Trendlər</SectionLabel>
      <Stack spacing={0.8} mb={3.5}>
        {trends.map((t) => (
          <Box
            key={t.tag}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: "10px 14px",
              borderRadius: "12px",
              bgcolor: "rgba(0,0,0,0.02)",
              border: "1px solid transparent",
              cursor: "pointer",
              transition: "all 0.2s ease",
              "&:hover": {
                bgcolor: "var(--card-bg)",
                borderColor: "rgba(93,202,165,0.25)",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
              },
            }}
          >
            {t.icon}
            <Typography
              fontSize={13}
              fontWeight={700}
              color="var(--text-primary)"
            >
              {t.tag}
            </Typography>
            <Typography
              fontSize={11}
              color="var(--text-disabled)"
              ml="auto"
              fontWeight={600}
            >
              {t.count}
            </Typography>
          </Box>
        ))}
      </Stack>

      {/* Photos */}
      <SectionLabel>Son Şəkillər</SectionLabel>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
        }}
      >
        {photos.map((src, i) => (
          <Box
            key={i}
            sx={{
              height: 82,
              borderRadius: "12px",
              overflow: "hidden",
              cursor: "pointer",
              transition: "transform 0.25s ease",
              "&:hover": { transform: "scale(1.06)", zIndex: 1 },
            }}
          >
            <img
              src={src}
              alt=""
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
});

export default Rightbar;