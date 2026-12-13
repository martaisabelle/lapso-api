import dns from 'node:dns';
import fs from 'node:fs';
import mongoose from 'mongoose';
import connectDB from '../src/config/database.js';
import Menu from '../src/models/menu.model.js';

if (process.env.DNS_SERVERS) {
  dns.setServers(process.env.DNS_SERVERS.split(','));
}

const dados = JSON.parse(fs.readFileSync('db.json', 'utf8'));

const ids = {
  1: '6a3380c4c2544069758ef83e',
  2: '6a33033e70adbcdce42fc186'
};

try {
  await connectDB();

  for (const menu of dados.menus) {
    const { id, criadoEm, horarios, ...campos } = menu;

    const existente = await Menu.findOne({
      $or: [{ _id: ids[id] }, { nome: menu.nome }]
    });

    if (existente) {
      console.log(`Ja existe: ${menu.nome}`);
      continue;
    }

    const documento = new Menu({
      ...campos,
      _id: ids[id],
      createdAt: new Date(criadoEm),
      updatedAt: new Date(criadoEm)
    });

    await documento.validate();

    await Menu.collection.insertOne({
      ...documento.toObject(),
      horarios
    });

    console.log(`Recuperado: ${menu.nome}`);
  }

  console.log('Total de menus:', await Menu.countDocuments());
} catch (erro) {
  console.error(erro.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
