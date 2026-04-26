import { memo, useCallback, useState } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardActions,
  CardMedia,
  Avatar,
  IconButton,
  Typography,
  Box,
  Chip,
  Stack,
} from "@mui/material";
import {
  FavoriteBorder,
  Favorite,
  ChatBubbleOutline,
  Delete,
  MoreVert,
  Share,
} from "@mui/icons-material";
import { API_URL } from "../api";

const tags = ["Texnologiya", "Dizayn", "Məişət", "Elm", "İdman", "Musiqi"];

const avatarColors = [
  { bg: "rgba(93, 202, 165, 0.15)", color: "#5DCAA5" },
  { bg: "rgba(55, 138, 221, 0.15)", color: "#378ADD" },
  { bg: "rgba(240, 153, 123, 0.15)", color: "#F0997B" },
  { bg: "rgba(175, 169, 236, 0.15)", color: "#AFA9EC" },
  { bg: "rgba(250, 199, 117, 0.15)", color: "#FAC775" },
];

const stableIndex = (id) => {
  const n =
    typeof id === "number"
      ? id
      : Math.abs(parseInt(String(id), 36) || 0);
  return n % 5;
};

const Post = memo(({ post, setPosts }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(
    () => Math.floor(Math.random() * 40) + 3
  );
  const [commentCount] = useState(() => Math.floor(Math.random() * 12));

  const colorSet = avatarColors[stableIndex(post.id)];
  const tag = tags[stableIndex(post.id)];

  const displayName =
    post.userId &&
    typeof post.userId === "string" &&
    isNaN(post.userId)
      ? post.userId
      : `İstifadəçi ${post.userId ?? "?"}`;

  const avatarLetter = displayName[0].toUpperCase();

  const handleLike = useCallback(() => {
    setLiked((prev) => {
      setLikeCount((c) => (prev ? c - 1 : c + 1));
      return !prev;
    });
  }, []);

  const handleDelete = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/${post.id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setPosts((prev) => prev.filter((p) => p.id !== post.id));
      }
    } catch (err) {
      console.error("Silmə xətası:", err);
    }
  }, [post.id, setPosts]);

  return (
    <Card
      elevation={0}
      sx={{
        bgcolor: "var(--card-bg)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderRadius: "22px",
        border: "1px solid var(--card-border)",
        boxShadow: "var(--shadow-md)",
        overflow: "hidden",
        transition:
          "transform 0.3s cubic-bezier(0.4,0,0.2,1), box-shadow 0.3s ease",
        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: "var(--shadow-lg)",
        },
      }}
    >
      {/* Post Image */}
      {post.image && (
        <CardMedia
          component="img"
          image={post.image}
          alt="post image"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
          sx={{
            maxHeight: 360,
            objectFit: "cover",
            display: "block",
            width: "100%",
          }}
        />
      )}

      {/* Header */}
      <CardHeader
        sx={{ pb: 0.5 }}
        avatar={
          <Avatar
            sx={{
              bgcolor: colorSet.bg,
              color: colorSet.color,
              fontWeight: 700,
              fontSize: 15,
              width: 44,
              height: 44,
              border: `1.5px solid ${colorSet.color}33`,
            }}
          >
            {avatarLetter}
          </Avatar>
        }
        action={
          <Stack
            direction="row"
            spacing={0.8}
            alignItems="center"
            mt={0.5}
          >
            <Chip
              label={tag}
              size="small"
              sx={{
                fontSize: "10px",
                height: 22,
                borderRadius: "7px",
                bgcolor: colorSet.bg,
                color: colorSet.color,
                fontWeight: 700,
                border: `1px solid ${colorSet.color}22`,
              }}
            />
            <IconButton
              size="small"
              sx={{ color: "var(--text-disabled)" }}
            >
              <MoreVert fontSize="small" />
            </IconButton>
          </Stack>
        }
        title={
          <Typography
            fontSize={14}
            fontWeight={700}
            color="var(--text-primary)"
            lineHeight={1.3}
          >
            {displayName}
          </Typography>
        }
        subheader={
          <Typography fontSize={11} color="var(--text-disabled)">
            {post.id} saat əvvəl
          </Typography>
        }
      />

      {/* Body */}
      <CardContent sx={{ pt: 1, pb: 0 }}>
        <Typography
          variant="body2"
          fontSize={14}
          lineHeight={1.85}
          color="var(--text-secondary)"
        >
          {post.body}
        </Typography>
      </CardContent>

      {/* Actions */}
      <CardActions
        disableSpacing
        sx={{
          px: 2,
          pb: 2,
          pt: 1.5,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <Stack direction="row" spacing={1}>
          {/* Like */}
          <Box
            onClick={handleLike}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.8,
              px: 1.8,
              py: 0.9,
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              bgcolor: liked ? colorSet.bg : "rgba(0,0,0,0.04)",
              color: liked ? colorSet.color : "var(--text-secondary)",
              "&:hover": {
                bgcolor: liked ? colorSet.bg : "rgba(0,0,0,0.07)",
              },
            }}
          >
            {liked ? (
              <Favorite sx={{ fontSize: 17 }} />
            ) : (
              <FavoriteBorder sx={{ fontSize: 17 }} />
            )}
            <Typography fontSize={13} fontWeight={700}>
              {likeCount}
            </Typography>
          </Box>

          {/* Comment */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.8,
              px: 1.8,
              py: 0.9,
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              bgcolor: "rgba(0,0,0,0.04)",
              color: "var(--text-secondary)",
              "&:hover": { bgcolor: "rgba(0,0,0,0.07)" },
            }}
          >
            <ChatBubbleOutline sx={{ fontSize: 17 }} />
            <Typography fontSize={13} fontWeight={700}>
              {commentCount}
            </Typography>
          </Box>

          {/* Share */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              px: 1.5,
              py: 0.9,
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.2s ease",
              bgcolor: "rgba(0,0,0,0.04)",
              color: "var(--text-secondary)",
              "&:hover": { bgcolor: "rgba(0,0,0,0.07)" },
            }}
          >
            <Share sx={{ fontSize: 17 }} />
          </Box>
        </Stack>

        {/* Delete */}
        <IconButton
          onClick={handleDelete}
          size="small"
          sx={{
            borderRadius: "12px",
            color: "var(--text-disabled)",
            transition: "all 0.2s ease",
            "&:hover": {
              bgcolor: "rgba(226,75,74,0.1)",
              color: "#E24B4A",
            },
          }}
        >
          <Delete fontSize="small" />
        </IconButton>
      </CardActions>
    </Card>
  );
});

export default Post;