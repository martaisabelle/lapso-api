import dns from 'node:dns';
import crypto from 'node:crypto';
import mongoose from 'mongoose';
import connectDB from '../src/config/database.js';
import AuthService from '../src/services/auth.service.js';
import User from '../src/models/user.model.js';

if (process.env.DNS_SERVERS) {
  dns.setServers(process.env.DNS_SERVERS.split(','));
}

const usuarios = [
  {
    nome: 'Admin Lapso',
    email: 'admin@lapso.com',
    role: 'admin'
  },
  {
    nome: 'Usuario Comum',
    email: 'user@lapso.com',
    role: 'user'
  }
];

try {
  await connectDB();

  for (const usuario of usuarios) {
    const existente = await User.findOne({
      email: usuario.email
    });

    if (existente) {
      console.log('Ja existe:', usuario.email);
      continue;
    }

    const senha = crypto.randomBytes(24).toString('hex');

    const criado = await AuthService.register({
      nome: usuario.nome,
      email: usuario.email,
      senha
    });

    await User.updateOne(
      { _id: criado._id },
      { $set: { role: usuario.role } }
    );

    console.log('Email:', usuario.email);
    console.log('Senha:', senha);
    console.log('Permissao:', usuario.role);
    console.log('------------------------');
  }

  console.log('Total de usuarios:', await User.countDocuments());
} catch (erro) {
  console.error(erro.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
