const Api = require('./Api');
const Ticket = require('./Ticket');
const Modal = require('./Modal');

class HelpDesk {
    constructor() {
        this.api = new Api('http://localhost:8080');
        this.modal = new Modal();
        this.tickets = [];
        this.currentDeleteId = null;
        this.init();
    }

    async init() {
        this.modal.init();
        this.modal.setCallbacks({
            onSave: (name, description) => this.saveTicket(name, description),
            onDeleteConfirm: () => this.confirmDelete()
        });

        document.getElementById('add-ticket-btn').addEventListener('click', () => {
            this.modal.open('add');
        });

        await this.loadTickets();
    }

    async loadTickets() {
        const container = document.getElementById('tickets-list');
        container.innerHTML = '<div class="loading">Загрузка...</div>';

        try {
            const data = await this.api.getAllTickets();
            this.tickets = data.map(item => new Ticket(item));
            this.render();
        } catch (error) {
            console.error('Ошибка загрузки:', error);
            container.innerHTML = '<div class="loading">Ошибка загрузки данных</div>';
        }
    }

    async saveTicket(name, description) {
        if (this.currentEditId) {
            const ticket = this.tickets.find(t => t.id === this.currentEditId);
            await this.api.updateTicket(this.currentEditId, name, description, ticket.status);
            this.currentEditId = null;
        } else {
            await this.api.createTicket(name, description);
        }
        await this.loadTickets();
    }

    async toggleStatus(id, currentStatus) {
        const ticket = this.tickets.find(t => t.id === id);
        await this.api.updateTicket(id, ticket.name, ticket.description, !currentStatus);
        await this.loadTickets();
    }

    async deleteTicket(id) {
        this.currentDeleteId = id;
        this.modal.openDelete();
    }

    async confirmDelete() {
        if (this.currentDeleteId) {
            await this.api.deleteTicket(this.currentDeleteId);
            this.currentDeleteId = null;
            await this.loadTickets();
        }
    }

    async editTicket(id) {
        this.currentEditId = id;
        const ticket = this.tickets.find(t => t.id === id);

        let fullTicket = ticket;
        if (!ticket.description) {
            fullTicket = await this.api.getTicketById(id);
        }

        this.modal.open('edit', fullTicket);
    }

    async showDescription(ticket) {
        const container = document.getElementById(`desc-${ticket.id}`);

        if (container && container.innerHTML.trim()) {
            container.innerHTML = '';
            return;
        }

        let fullTicket = ticket;
        if (!ticket.description) {
            fullTicket = await this.api.getTicketById(ticket.id);
            ticket.description = fullTicket.description;
        }

        if (container) {
            container.innerHTML = `<div class="ticket-description">${fullTicket.description || 'Нет описания'}</div>`;
        }
    }

    render() {
        const container = document.getElementById('tickets-list');

        if (this.tickets.length === 0) {
            container.innerHTML = '<div class="loading">Нет тикетов. Создайте новый!</div>';
            return;
        }

        container.innerHTML = '';

        this.tickets.forEach(ticket => {
            const ticketDiv = document.createElement('div');
            ticketDiv.className = 'ticket-item';
            ticketDiv.innerHTML = `
                <div class="ticket-header" data-id="${ticket.id}">
                    <div class="ticket-status ${ticket.status ? 'completed' : ''}" data-id="${ticket.id}"></div>
                    <div class="ticket-title">${ticket.name}</div>
                    <div class="ticket-created">${ticket.formatDate()}</div>
                    <div class="ticket-actions">
                        <button class="edit-btn" data-id="${ticket.id}">✎</button>
                        <button class="delete-btn" data-id="${ticket.id}">✕</button>
                    </div>
                </div>
                <div id="desc-${ticket.id}" class="ticket-description-container"></div>
            `;

            // Обработчик для заголовка (открытие описания)
            const header = ticketDiv.querySelector('.ticket-header');
            header.addEventListener('click', (e) => {
                if (!e.target.classList.contains('edit-btn') &&
                    !e.target.classList.contains('delete-btn') &&
                    !e.target.classList.contains('ticket-status')) {
                    this.showDescription(ticket);
                }
            });

            // Обработчик статуса
            const statusBtn = ticketDiv.querySelector('.ticket-status');
            statusBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleStatus(ticket.id, ticket.status);
            });

            // Обработчик редактирования
            const editBtn = ticketDiv.querySelector('.edit-btn');
            editBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.editTicket(ticket.id);
            });

            // Обработчик удаления
            const deleteBtn = ticketDiv.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                this.deleteTicket(ticket.id);
            });

            container.appendChild(ticketDiv);
        });
    }
}

module.exports = HelpDesk;