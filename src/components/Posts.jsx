import { useEffect, useCallback, useMemo, useState } from "react";
import {
  Box,
  CircularProgress,
  Typography,
  Avatar,
  Stack,
} from "@mui/material";
import Post from "./Post";
import { API_URL } from "../api";

const stories = [
  { label: "Əlavə et", isAdd: true },
  { label: "Adel", from: "#5DCAA5", to: "#378ADD" },
  { label: "Leyla", from: "#F0997B", to: "#ED93B1" },
  { label: "Tural", from: "#AFA9EC", to: "#85B7EB" },
  { label: "Rena", from: "#FAC775", to: "#97C459" },
];

export default function Posts({ posts, setPosts }) {
  const [loading, setLoading] = useState(true);

  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch(API_URL);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      setPosts(data.slice(0, 20));
    } catch (err) {
      console.error("Postları yükləmək alınmadı:", err);
    } finally {
      setLoading(false);
    }
  }, [setPosts]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const sortedPosts = useMemo(() => {
    return [...posts].sort((a, b) => {
      if (a.createdAt && b.createdAt)
        return new Date(b.createdAt) - new Date(a.createdAt);
      if (a.createdAt) return -1;
      if (b.createdAt) return 1;
      return 0;
    });
  }, [posts]);

  return (
    <Box
      flex={1}
      py={1.5}
      px={1}
      display="flex"
      flexDirection="column"
      gap={2}
      minWidth={0}
    >
      {/* Stories */}
      <Box
        sx={{
          display: "flex",
          gap: 2,
          p: "16px 20px",
          bgcolor: "var(--card-bg)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          borderRadius: "22px",
          border: "1px solid var(--card-border)",
          boxShadow: "var(--shadow-md)",
          overflowX: "auto",
          flexShrink: 0,
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
          transition: "background 0.3s ease",
        }}
      >
        {stories.map((s) => (
          <Box
            key={s.label}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              flexShrink: 0,
              transition: "transform 0.22s ease",
              "&:hover": { transform: "scale(1.08)" },
            }}
          >
            <Box
              sx={{
                width: 60,
                height: 60,
                borderRadius: "50%",
                p: "3px",
                background: s.isAdd
                  ? "var(--accent)"
                  : `linear-gradient(135deg, ${s.from}, ${s.to})`,
              }}
            >
              <Box
                sx={{
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  border: "3px solid var(--bg)",
                  bgcolor: s.isAdd ? "var(--bg)" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  color: "var(--accent)",
                  fontSize: 24,
                  fontWeight: 800,
                }}
              >
                {s.isAdd ? (
                  "+"
                ) : (
                  <Avatar
                    src={`https://i.pravatar.cc/150?u=${s.label}`}
                    sx={{ width: "100%", height: "100%" }}
                  />
                )}
              </Box>
            </Box>
            <Typography
              fontSize={12}
              fontWeight={600}
              color="var(--text-primary)"
              noWrap
            >
              {s.label}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Posts List */}
      {loading ? (
        <Box display="flex" justifyContent="center" pt={6}>
          <CircularProgress
            size={36}
            thickness={4}
            sx={{ color: "var(--accent)" }}
          />
        </Box>
      ) : sortedPosts.length === 0 ? (
        <Typography
          textAlign="center"
          color="var(--text-disabled)"
          py={6}
          fontSize={15}
        >
          Hələ post yoxdur.
        </Typography>
      ) : (
        <Stack spacing={2}>
          {sortedPosts.map((post) => (
            <Post key={post.id} post={post} setPosts={setPosts} />
          ))}
        </Stack>
      )}
    </Box>
  );
}