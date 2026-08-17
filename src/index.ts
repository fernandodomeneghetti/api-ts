import express, { Request, Response } from 'express';

const app = express();
const PORT = 3001;

app.use(express.json());

interface Usuario {
  id: number;
  nome: string;
}

let usuarios: Usuario[] = [
  { id: 1, nome: 'João' },
  { id: 2, nome: 'Maria' }
];

app.get('/api/usuarios', (req: Request, res: Response) => {
  res.json(usuarios);
});

app.post('/api/usuarios', (req: Request, res: Response) => {
  const novoUsuario: Usuario = { id: usuarios.length + 1, ...req.body } as Usuario;
  usuarios.push(novoUsuario);
  res.status(201).json(novoUsuario);
});

app.put('/api/usuarios/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const idx = usuarios.findIndex(u => u.id === id);
  if (idx > -1) {
    usuarios[idx] = { id, ...req.body } as Usuario;
    res.json(usuarios[idx]);
  } else {
    res.status(404).json({ message: 'Usuário não encontrado' });
  }
});

app.delete('/api/usuarios/:id', (req: Request, res: Response) => {
  const id = Number(req.params.id);
  usuarios = usuarios.filter(u => u.id !== id);
  res.status(204).send();
});

app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
