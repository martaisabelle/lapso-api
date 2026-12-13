// Aula 18: WebController
import MenuService from '../services/menu.service.js';

class WebController {
  static async listMenusPage(req, res, next) {
    try {
      const menus = await MenuService.getAll();
      res.render('menus', {
        title: 'Cardápio — Lapso',
        menus,
      });
    } catch (error) {
      next(error);
    }
  }

  static async listReservasPage(req, res, next) {
    try {
      const reservasComMenu = [
        {
          id: '001',
          nomeCliente: 'Cliente 01',
          nomeMenu: 'Lapso de Cerrado',
          data: '2026-08-15',
          horario: '20:00',
          numeroPessoas: 2,
          harmonizacao: true,
          valorTotal: 3300,
          status: 'confirmada'
        },
        {
          id: '002',
          nomeCliente: 'Cliente 02',
          nomeMenu: 'Lapso de Cerrado',
          data: '2026-08-20',
          horario: '19:30',
          numeroPessoas: 1,
          harmonizacao: false,
          valorTotal: 980,
          status: 'confirmada'
        },
        {
          id: '003',
          nomeCliente: 'Cliente 03',
          nomeMenu: 'Raiz',
          data: '2026-08-21',
          horario: '12:30',
          numeroPessoas: 5,
          harmonizacao: false,
          valorTotal: 975,
          status: 'confirmada'
        }
      ];

      res.render('reservas', {
        title: 'Reservas — Lapso',
        reservas: reservasComMenu,
      });
    } catch (error) {
      next(error);
    }
  }
}

export default WebController;