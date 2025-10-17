import { createContext, useContext, useEffect, useState } from "react";
import api, { Tokens } from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const boot = async () => {
      if (!Tokens.access) return;
      try {
        await validateToken();
      } catch {
        Tokens.clear();
      }
    };
    boot();
  }, []);

  const loginV1 = async ({ documento, contraseña }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/v1/auth/login", {
        documento,
        contraseña,
      });
      Tokens.set(data.tokenJWT, data.refreshToken);
      await validateToken();
    } finally {
      setLoading(false);
    }
  };

  const loginV2 = async ({ correo, contraseña }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/v2/auth/login", {
        correo,
        contraseña,
      });
      Tokens.set(data.tokenJWT, data.refreshToken);
      await validateToken();
    } finally {
      setLoading(false);
    }
  };

  const loginV3 = async ({ codigoOTP }) => {
    setLoading(true);
    try {
      const { data } = await api.post("/api/v3/auth/login", { codigoOTP });
      Tokens.set(data.tokenJWT, data.refreshToken);
      await validateToken();
    } finally {
      setLoading(false);
    }
  };

  const sendOtp = async ({ canal, destino, mensaje }) => {
    const { data } = await api.post("/api/v1/notifications/send", {
      canal,
      destino,
      mensaje,
    });
    return data;
  };

  const validateToken = async () => {
    await api.post("/api/v1/auth/validate");
    setUser({ ok: true });
  };

  const logout = () => {
    Tokens.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginV1,
        loginV2,
        loginV3,
        sendOtp,
        validateToken,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
