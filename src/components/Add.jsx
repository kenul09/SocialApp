import { useState, useCallback, useRef } from "react";
import {
  Box, Modal, Typography, TextField,
  Button, Stack, IconButton, CircularProgress,
} from "@mui/material";
import {
  Close, EmojiEmotions, PhotoLibrary,
  Videocam, PersonAdd, AddCircle, CloudUpload,
} from "@mui/icons-material";

// 🚀 API URL
const API_URL = "https://jsonplaceholder.typicode.com/posts";

// --- Stil Tənzimləmələri ---
const modalSx = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { xs: "92%", sm: 500 },
  bgcolor: "background.paper",
  backdropFilter: "blur(24px)",
  borderRadius: "26px",
  border: "1px solid rgba(255, 255, 255, 0.3)",
  boxShadow: "0 24px 80px rgba(0,0,0,0.2)",
  p: 3.5,
  outline: "none",
};

const inputSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "14px",
    bgcolor: "rgba(0,0,0,0.02)",
    fontSize: 14,
    "& fieldset": { borderColor: "rgba(0,0,0,0.1)" },
    "&:hover fieldset": { borderColor: "#5DCAA5" },
    "&.Mui-focused fieldset": { borderColor: "#5DCAA5", borderWidth: "1.5px" },
  },
};

export default function Add({ setPosts }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ userId: "", body: "", imageUrl: "", imagePreview: "" });
  const [loading, setLoading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [imageTab, setImageTab] = useState("url");
  const fileInputRef = useRef(null);

  const handleOpen = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setForm({ userId: "", body: "", imageUrl: "", imagePreview: "" });
    setImageTab("url");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const processImageFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      setForm((prev) => ({ ...prev, imagePreview: e.target.result, imageUrl: "" }));
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    processImageFile(e.dataTransfer.files[0]);
  };

  // --- Məntiqi Dəyişənlər (Return-dən əvvəl bura əlavə olundu) ---
  const resolvedImage = form.imagePreview || form.imageUrl.trim();
  const isButtonDisabled = loading || (!form.body.trim() && !resolvedImage);

  const handleSubmit = async () => {
    if (!form.body.trim() && !resolvedImage) return;

    setLoading(true);
    try {
      const payload = {
        userId: form.userId.trim() || "Anonim",
        body: form.body.trim(),
        image: resolvedImage,
        createdAt: new Date().toISOString(),
      };

      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Server xətası");

      const data = await res.json();

      // 🔥 Səhifəyə dərhal düşməsi üçün siyahını yeniləyirik
      setPosts((prev) => [{ ...data, ...payload, id: Date.now() }, ...prev]);

      handleClose();
    } catch (err) {
      console.error("Xəta:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box
        onClick={handleOpen}
        sx={{
          position: "fixed", bottom: 34, right: 34,
          width: 56, height: 56, borderRadius: "20px",
          bgcolor: "#5DCAA5", display: "flex",
          alignItems: "center", justifyContent: "center",
          cursor: "pointer", zIndex: 1000,
          boxShadow: "0 8px 32px rgba(93,202,165,0.4)",
          transition: "0.3s", "&:hover": { transform: "scale(1.1) rotate(90deg)" }
        }}
      >
        <AddCircle sx={{ color: "#fff", fontSize: 32 }} />
      </Box>

      <Modal open={open} onClose={handleClose} closeAfterTransition>
        <Box sx={modalSx}>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
            <Typography fontWeight={800} fontSize={18}>Yeni Paylaşım</Typography>
            <IconButton onClick={handleClose} size="small" sx={{ bgcolor: "rgba(0,0,0,0.05)" }}>
              <Close fontSize="small" />
            </IconButton>
          </Box>

          <Stack spacing={2}>
            <TextField label="Ad Soyad" name="userId" value={form.userId} onChange={handleChange} fullWidth sx={inputSx} />
            <TextField label="Nə düşünürsən?" name="body" value={form.body} onChange={handleChange} fullWidth multiline rows={4} sx={inputSx} />

            <Box>
              <Stack direction="row" spacing={1} mb={1.5}>
                {["url", "upload"].map((tab) => (
                  <Button
                    key={tab}
                    onClick={() => setImageTab(tab)}
                    sx={{
                      borderRadius: "10px", fontSize: 12, textTransform: "none",
                      bgcolor: imageTab === tab ? "#5DCAA5 !important" : "rgba(0,0,0,0.04)",
                      color: imageTab === tab ? "#fff" : "text.secondary"
                    }}
                  >
                    {tab === "url" ? "🔗 URL" : "📁 Yüklə"}
                  </Button>
                ))}
              </Stack>

              {imageTab === "url" ? (
                <TextField label="Şəkil URL" name="imageUrl" value={form.imageUrl} onChange={handleChange} fullWidth sx={inputSx} />
              ) : (
                <Box
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current.click()}
                  sx={{
                    border: "2px dashed", borderColor: dragOver ? "#5DCAA5" : "rgba(0,0,0,0.1)",
                    borderRadius: "16px", p: 3, textAlign: "center", cursor: "pointer",
                    bgcolor: dragOver ? "rgba(93,202,165,0.05)" : "rgba(0,0,0,0.02)"
                  }}
                >
                  <input type="file" ref={fileInputRef} hidden onChange={(e) => processImageFile(e.target.files[0])} />
                  <CloudUpload sx={{ color: "text.disabled", mb: 1 }} />
                  <Typography variant="caption" display="block">Şəkili bura sürüşdürün</Typography>
                </Box>
              )}

              {resolvedImage && (
                <Box mt={2} position="relative">
                  <img src={resolvedImage} alt="Preview" style={{ width: "100%", borderRadius: "12px", maxHeight: "200px", objectFit: "cover" }} />
                  <Typography onClick={() => setForm({...form, imagePreview: "", imageUrl: ""})} sx={{ cursor: "pointer", color: "error.main", fontSize: 12, mt: 1, textAlign: "right" }}>✕ Şəkili sil</Typography>
                </Box>
              )}
            </Box>
          </Stack>

          <Button
            onClick={handleSubmit}
            variant="contained"
            fullWidth
            disabled={isButtonDisabled}
            sx={{
              mt: 3, py: 1.5, borderRadius: "15px", fontWeight: 700,
              bgcolor: isButtonDisabled ? "rgba(0,0,0,0.1) !important" : "#5DCAA5 !important",
              color: "#fff !important", transition: "0.2s",
              "&:hover": { transform: isButtonDisabled ? "none" : "translateY(-2px)" }
            }}
          >
            {loading ? <CircularProgress size={24} sx={{ color: "#fff" }} /> : "Paylaş"}
          </Button>
        </Box>
      </Modal>
    </>
  );
}