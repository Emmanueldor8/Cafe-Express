import React from "react";
import { Box, Paper, Typography, Chip } from "@mui/material";
import WifiIcon from "@mui/icons-material/Wifi";
import WifiOffIcon from "@mui/icons-material/WifiOff";
import { keyframes } from "@mui/system";

import { UseStateColor } from "../hooks/useState";
import { UseEffectCounter } from "../hooks/useEffect";
import { UseContextSimple } from "../hooks/useContext";
import { UseRefExample } from "../hooks/useRef";
import { UseReducerExample } from "../hooks/useReduce";
import { UseCallbackExample } from "../hooks/useCallback";
import { UseMemoExample } from "../hooks/useMemo";
import { UseCustomHookExample } from "../hooks/useCustomHook";
import { useOnlineStatus } from "../hooks/useStateOnline";

export const Offers = () => {
  const isOnline = useOnlineStatus();

  const pulse = keyframes`
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.2); opacity: 0.7; }
    100% { transform: scale(1); opacity: 1; }
  `;

  const HookCard = ({ children, title }) => (
    <Paper
      elevation={3}
      sx={{
        p: 2,
        borderRadius: 2,
        textAlign: "center",
      }}
    >
      <Typography variant="subtitle1" mb={1}>
        {title}
      </Typography>
      {children}
    </Paper>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" mb={2}>
        Hooks de React
      </Typography>
      <Paper
        elevation={3}
        sx={{
          mb: 3,
          p: 2,
          borderRadius: 3,
          display: "flex",
          alignItems: "center",
          gap: 2,
          width: "fit-content",
          backgroundColor: isOnline ? "#e8f5e9" : "#ffebee",
        }}
      >
        <Box
          sx={{
            animation: isOnline ? `${pulse} 1.5s infinite` : "none",
            color: isOnline ? "green" : "red",
          }}
        >
          {isOnline ? (
            <WifiIcon fontSize="large" />
          ) : (
            <WifiOffIcon fontSize="large" />
          )}
        </Box>

        <Chip
          label={isOnline ? "En línea" : "Desconectado"}
          color={isOnline ? "success" : "error"}
          sx={{ fontWeight: "bold" }}
        />
      </Paper>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "repeat(3, 1fr)",
          },
          gap: 3,
        }}
      >
        <HookCard title="useState">
          <UseStateColor />
        </HookCard>

        <HookCard title="useEffect">
          <UseEffectCounter />
        </HookCard>

        <HookCard title="useContext">
          <UseContextSimple />
        </HookCard>

        <HookCard title="useRef">
          <UseRefExample />
        </HookCard>

        <HookCard title="useReducer">
          <UseReducerExample />
        </HookCard>

        <HookCard title="useCallback">
          <UseCallbackExample />
        </HookCard>

        <HookCard title="useMemo">
          <UseMemoExample />
        </HookCard>

        <HookCard title="Custom Hook">
          <UseCustomHookExample />
        </HookCard>
      </Box>
    </Box>
  );
};
