import { useState } from "react";
import PageShell from "../components/PageShell";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import MenuItem from "@mui/material/MenuItem";
import { useAuth } from "../context/AuthContext";

export default function LoginV3() {
  const { loginV3, sendOtp, loading } = useAuth();
  const [destino, setDestino] = useState("");
  const [canal, setCanal] = useState("email");
  const [enviado, setEnviado] = useState(false);
  const [codigoOTP, setCodigoOTP] = useState("");
  const [error, setError] = useState("");

  const solicitar = async () => {
    setError("");
    try {
      await sendOtp({ canal, destino, mensaje: "Tu OTP" });
      setEnviado(true);
    } catch (e) {
      setError("No se pudo enviar el OTP");
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await loginV3({ codigoOTP });
    } catch (e) {
      setError("OTP inválido o expirado");
    }
  };

  return (
    <PageShell>
      <Typography variant="h2" gutterBottom>Login OTP</Typography>
      <Stack spacing={2}>
        <TextField
          select
          label="Canal"
          value={canal}
          onChange={(e) => setCanal(e.target.value)}
        >
          <MenuItem value="email">Email</MenuItem>
          <MenuItem value="sms">SMS</MenuItem>
          <MenuItem value="whatsapp">WhatsApp</MenuItem>
        </TextField>
        <TextField
          label="Destino"
          value={destino}
          onChange={(e) => setDestino(e.target.value)}
        />
        <Button onClick={solicitar} disabled={loading || !destino}>
          Enviar OTP
        </Button>

        {enviado && (
          <form onSubmit={submit}>
            <Stack spacing={2}>
              <TextField
                label="Código OTP"
                value={codigoOTP}
                onChange={(e) => setCodigoOTP(e.target.value)}
              />
              <Button
                type="submit"
                variant="contained"
                disabled={loading || !codigoOTP}
                startIcon={loading ? <CircularProgress size={18} /> : null}
              >
                Ingresar
              </Button>
            </Stack>
          </form>
        )}
        {error && <Alert severity="error">{error}</Alert>}
      </Stack>
    </PageShell>
  );
}
