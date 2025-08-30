import { useState } from "react";
import { socket } from "../lib/socket";

type Props = { onSuccess: () => void };

const Login = ({ onSuccess }: Props) => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    socket.emit("login", name, (res) => {
      if (res.ok) {
        setError("");
        onSuccess();
      } else {
        setError(res.error!);
      }
    });
  };

  return (
    <div>
      <h1>Логин</h1>
      <form onSubmit={submit}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Введите имя..."
        />
        <button type="submit">Войти</button>
        {error && <div style={{ color: "red" }}>{error}</div>}
      </form>
    </div>
  );
};

export default Login;
