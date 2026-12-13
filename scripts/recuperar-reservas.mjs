import dns from 'node:dns';
import mongoose from 'mongoose';
import connectDB from '../src/config/database.js';
import Reserva from '../src/models/reserva.model.js';
import Menu from '../src/models/menu.model.js';

if (process.env.DNS_SERVERS) {
  dns.setServers(process.env.DNS_SERVERS.split(','));
}

const reservas = [
  {
    _id: '6a33815bc2544069758ef83f',
    nomeCliente: 'Ana Lima',
    email: 'ana@example.com',
    telefone: '(00) 00000-0001',
    data: '2026-08-15',
    horario: '20:00',
    numeroPessoas: 2,
    menuId: '6a3380c4c2544069758ef83e',
    harmonizacao: true,
    status: 'confirmada'
  },
  {
    _id: '6a43889dd72ec127e1ee1ee4',
    nomeCliente: 'Marco Carvalho',
    email: 'marco@example.com',
    telefone: '(00) 00000-0002',
    data: '2026-08-20',
    horario: '19:30',
    numeroPessoas: 1,
    menuId: '6a3380c4c2544069758ef83e',
    harmonizacao: false,
    status: 'confirmada'
  },
  {
    _id: '6a34933c26303c63ac164032',
    nomeCliente: 'João Nakamura',
    email: 'joao@example.com',
    telefone: '(00) 00000-0003',
    data: '2026-08-21',
    horario: '12:30',
    numeroPessoas: 5,
    menuId: '6a33033e70adbcdce42fc186',
    harmonizacao: false,
    status: 'confirmada'
  }
];

try {
  await connectDB();

  for (const reserva of reservas) {
    const menu = await Menu.findById(reserva.menuId);

    if (!menu) {
      throw new Error('Menu nao encontrado');
    }

    const existente = await Reserva.findOne({
      $or: [
        { _id: reserva._id },
        {
          nomeCliente: reserva.nomeCliente,
          data: reserva.data,
          menuId: reserva.menuId
        }
      ]
    });

    if (existente) {
      console.log(`Ja existe: ${reserva.nomeCliente}`);
      continue;
    }

    await Reserva.create({
      ...reserva,
      nomeMenu: menu.nome,
      tipoMenu: menu.tipo,
      valorTotal: (
        reserva.harmonizacao && menu.precoHarmonizacao
          ? menu.precoHarmonizacao
          : menu.preco
      ) * reserva.numeroPessoas
    });
    console.log(`Recuperada: ${reserva.nomeCliente}`);
  }

  console.log('Total de reservas:', await Reserva.countDocuments());
} catch (erro) {
  console.error(erro.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
