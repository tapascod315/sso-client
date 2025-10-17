import { useState } from "react";
import PageShell from "../components/PageShell";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import { useAuth } from "../context/AuthContext";

export default function LoginV1() {
  const { loginV1, loading } = useAuth();
  const [form, setForm] = useState({ documento: "", contraseña: "" });
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await loginV1(form);
    } catch (e) {
      setError("No se pudo iniciar sesión v1");
    }
  };

  return (
    <PageShell>
      <Typography variant="h2" gutterBottom>Login v1</Typography>
      <form onSubmit={submit}>
        <Stack spacing={2}>
          <TextField
            label="Documento"
            value={form.documento}
            onChange={(e) => setForm({ ...form, documento: e.target.value })}
          />
          <TextField
            label="Contraseña"
            type="password"
            value={form.contraseña}
            onChange={(e) => setForm({ ...form, contraseña: e.target.value })}
          />
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            startIcon={loading ? <CircularProgress size={18} /> : null}
          >
            Ingresar
          </Button>
          {error && <Alert severity="error">{error}</Alert>}
        </Stack>
      </form>
    </PageShell>
  );
}
