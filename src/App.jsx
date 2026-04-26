import { useState, useEffect } from "react";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import { Box } from "@mui/material";
import Navbar from "./components/Navbar";
import Leftbar from "./components/Leftbar";
import Posts from "./components/Posts";
import Rightbar from "./components/Rightbar";
import Add from "./components/Add";

function buildTheme(darkMode) {
  return createTheme({
    palette: {
      mode: darkMode ? "dark" : "light",
      primary: { main: "#02f2e6" },
      background: {
        default: darkMode ? "#0f1117" : "#F0F2F5",
        paper: darkMode
          ? "rgba(20,24,36,0.92)"
          : "rgba(255,255,255,0.88)",
      },
    },
    typography: {
      fontFamily: "'Plus Jakarta Sans', sans-serif",
    },
  });
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      darkMode ? "dark" : "light"
    );
  }, [darkMode]);

  const theme = buildTheme(darkMode);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <Box
        sx={{
          display: "flex",
          maxWidth: 1380,
          margin: "0 auto",
          alignItems: "flex-start",
        }}
      >
        <Leftbar />
        <Posts posts={posts} setPosts={setPosts} />
        <Rightbar />
      </Box>
      <Add setPosts={setPosts} />
    </ThemeProvider>
  );
}